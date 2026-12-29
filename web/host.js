// 巡记 browser host: IndexedDB local record, offline assets, file exchange,
// preview/confirm, save/export status, storage-failure retry, a record-scope
// tab lock, and revision-checked writes.  All CRDT and domain logic lives in
// MoonBit (`MoonRounds.*`).

(function () {
  "use strict";

  const DB_NAME = "moonbit-rounds";
  const STORE = "state";
  const KEY = "current";
  const LOCK_NAME = "rounds-record-current";
  const WRITER_KEY = "rounds.deviceWriter";
  const GUIDE_KEY = "rounds.guideDismissed";
  const DEFAULT_ITEMS = ["东门", "机柜", "备用电源"];
  const STATUS_LABEL = { pending: "○ 待检", ok: "✓ 正常", issue: "! 异常" };
  const STATUS_TEXT = { pending: "待检", ok: "正常", issue: "异常" };
  // The offline copy's state, in words.  `ready` is only ever set from the
  // service worker's answer about what is in its cache.
  const OFFLINE_LABEL = {
    pending: "检测中",
    preparing: "准备中",
    ready: "已就绪",
    failed: "失败",
    unsupported: "不可用",
  };
  const OFFLINE_ACTIVATE_TIMEOUT_MS = 20000;
  const OFFLINE_STATUS_TIMEOUT_MS = 5000;
  const ERROR_TEXT = {
    invalid_record: "本机记录无法读取",
    invalid_status: "状态只能是待检、正常或异常",
    invalid_title: "名称不能为空，也不能包含制表符或换行",
    invalid_tag: "异常描述不能为空，也不能包含制表符或换行",
    invalid_file: "文件已损坏或不是巡记交班文件",
    wrong_document: "这是另一张巡检单的交班文件，不能合并",
    not_found: "检查项不存在",
    invalid_filter: "筛选条件无效",
    invalid_writer: "本机身份无效",
    invalid_doc: "巡检单号无效",
    invalid_file_or_title: "文件中的检查项字段无效",
    invalid_number: "交班文件里的数字无效或超出范围，不能导入",
    clock_exhausted: "本机记录的逻辑时钟已达最大值，无法继续写入。仍可查看和导出本单；如需继续巡检，请更换数据文件（新建巡检单，或导入另一张巡检单的交班文件）。",
    counter_exhausted: "本机记录的异常描述计数已达最大值，无法继续添加标签。仍可查看和导出本单；如需继续巡检，请更换数据文件（新建巡检单，或导入另一张巡检单的交班文件）。",
  };

  const params = new URLSearchParams(location.search);
  let failStorageBudget = Math.max(0, parseInt(params.get("failstorage") || "0", 10) || 0);

  let core = null;
  let db = null;
  let currentRecord = "";
  let savedRecord = "";
  let savedAt = null;
  let saveState = { status: "idle", at: null, message: "" };
  let viewFilter = "all";
  let route = "home";
  let writer = "";
  let docInfo = null;
  let lastExport = { record: "", at: null, filename: "" };
  let readonly = false;
  let lockPending = false;
  let lockHandle = null;
  let conflict = false;
  let storageRevision = 0;
  let writeQueue = Promise.resolve();
  let modalHandler = null;
  let previewBase = null;
  let offlineState = { status: "pending", version: null, detail: "" };
  let swRegistration = null;
  // The version of the newest worker whose cache is complete: announced by
  // that worker when its install finishes, or read from the waiting worker by
  // a page opened later.  While pages on the previous version are open the
  // new worker waits and the two differ; once the last page on the old
  // version is closed the new one takes over and they agree again.
  let installedVersion = null;
  // R06-C: the stored record was kept as it was but cannot be read (a
  // malformed number, an unknown status or another form of damage).  Nothing
  // is overwritten or reset automatically; the home page explains how to take
  // a raw backup and how to start over.
  let recordDamaged = false;

  function $(id) {
    return document.getElementById(id);
  }

  // --- offline readiness and network status (R06) -------------------------
  function renderStatusStrip() {
    const online = navigator.onLine;
    const network = $("network-value");
    if (network) network.textContent = online ? "联网" : "离线";
    const networkChip = $("chip-network");
    if (networkChip) networkChip.dataset.state = online ? "online" : "offline";
    const chip = $("chip-offline");
    if (!chip) return;
    chip.dataset.state = offlineState.status;
    const value = $("offline-value");
    value.textContent = OFFLINE_LABEL[offlineState.status] || offlineState.status;
    if (offlineState.status === "ready" && offlineState.version !== null) {
      value.textContent += "（缓存 v" + offlineState.version + "）";
    }
    let note = "";
    if (offlineState.status === "failed") {
      note = "离线资源准备失败：" + (offlineState.detail || "原因未知") +
        "。联网时可以继续使用，但现在断网后将无法打开本页。";
    } else if (offlineState.status === "unsupported") {
      note = "此环境不支持离线缓存：联网时可以继续使用，断网后将无法打开本页。";
    } else if (offlineState.status !== "ready") {
      note = "离线资源尚未就绪：就绪之前断网将无法打开本页。";
    } else if (!online) {
      note = "当前离线：离线资源已就绪，本机记录照常保存到本机。";
    } else if (installedVersion !== null && installedVersion !== String(offlineState.version)) {
      note = "离线资源有新版本（缓存 v" + installedVersion + "）：当前页面继续使用缓存 v" +
        offlineState.version + "，不会被刷新；关闭所有巡记页面后重新打开即生效。";
    }
    const noteNode = $("offline-note");
    noteNode.textContent = note;
    noteNode.hidden = note === "";
    noteNode.dataset.state = offlineState.status;
    $("offline-retry").hidden = offlineState.status !== "failed";
    document.body.dataset.offlineReady = offlineState.status;
  }

  function setOffline(status, version, detail) {
    offlineState = { status: status, version: version, detail: detail || "" };
    renderStatusStrip();
  }

  function errorText(error) {
    return error && error.message ? error.message : String(error);
  }

  // Asks one worker what is really in its cache.
  function askOfflineStatus(worker, timeoutMs) {
    return new Promise((resolve) => {
      if (!worker) {
        resolve(null);
        return;
      }
      const channel = new MessageChannel();
      const timer = setTimeout(() => resolve(null), timeoutMs);
      channel.port1.onmessage = (event) => {
        clearTimeout(timer);
        const data = event.data || {};
        resolve(data.type === "offline-status" ? data : null);
      };
      worker.postMessage({ type: "offline-status" }, [channel.port2]);
    });
  }

  // Resolves with the active worker; rejects with the reason when the
  // installing worker gives up (an asset that failed to download) and no
  // worker is in control, or when nothing activates in time.  A failed
  // update leaves the previous version in control, and that one answers.
  function waitForActiveWorker(registration, timeoutMs) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => finish(new Error("Service Worker 安装超时")), timeoutMs);
      function finish(value) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (value instanceof Error) reject(value);
        else resolve(value);
      }
      function check() {
        const worker = registration.active || navigator.serviceWorker.controller;
        if (worker) finish(worker);
      }
      function gaveUp() {
        return !registration.active && !navigator.serviceWorker.controller;
      }
      function watch(worker) {
        if (!worker) return;
        if (worker.state === "redundant") {
          if (gaveUp()) finish(new Error("Service Worker 安装失败（有离线资源未能下载）"));
          return;
        }
        worker.addEventListener("statechange", () => {
          if (worker.state === "activated") check();
          else if (worker.state === "redundant" && gaveUp()) {
            finish(new Error("Service Worker 安装失败（有离线资源未能下载）"));
          }
        });
      }
      watch(registration.installing);
      registration.addEventListener("updatefound", () => watch(registration.installing));
      check();
    });
  }

  async function prepareOffline() {
    if (!("serviceWorker" in navigator) ||
        !(location.protocol === "http:" || location.protocol === "https:")) {
      setOffline("unsupported", null, "");
      return;
    }
    if (offlineState.status !== "ready") setOffline("preparing", null, "");
    try {
      // The worker in control answers first: what it has cached is the state
      // right now, whatever looking for an update then does.
      const controlling = navigator.serviceWorker.controller;
      if (controlling) {
        const current = await askOfflineStatus(controlling, OFFLINE_STATUS_TIMEOUT_MS);
        if (current && current.ready) setOffline("ready", current.version, "");
      }
      swRegistration = await navigator.serviceWorker.register("./sw.js");
      swRegistration.addEventListener("controllerchange", refreshOfflineStatus);
      // A page served from the offline copy does not make the browser look
      // for a new worker by itself; ask explicitly, so an update is found
      // while online and the state shown follows the version in control.
      swRegistration.update().catch(() => {});
      const worker = await waitForActiveWorker(swRegistration, OFFLINE_ACTIVATE_TIMEOUT_MS);
      const status = await askOfflineStatus(worker, OFFLINE_STATUS_TIMEOUT_MS);
      if (!status) throw new Error("读不到离线资源状态");
      if (!status.ready) throw new Error("缓存未写入：" + (status.missing || []).join("、"));
      setOffline("ready", status.version, "");
      await noteWaitingVersion();
    } catch (error) {
      setOffline("failed", null, errorText(error));
    }
  }

  // A newer version may be complete and waiting for the pages on the old one
  // (R06-A).  Pages that were open when it installed heard its announcement;
  // a page opened later asks the waiting worker directly, so it also learns
  // that it runs on the old version.  Nothing here refreshes the page: it
  // keeps the version it started with until it is closed, and the new
  // version takes over once the last page on the old one is gone.
  async function noteWaitingVersion() {
    const waiting = swRegistration && swRegistration.waiting;
    if (!waiting) return;
    const status = await askOfflineStatus(waiting, OFFLINE_STATUS_TIMEOUT_MS);
    if (status && status.ready) {
      installedVersion = String(status.version);
      renderStatusStrip();
    }
  }

  // The worker in control changed — the first install claiming this page, or
  // a new version that took over once no page on the old one was left.  The
  // state is re-read from the worker in control; once it is the new version
  // the two agree and the note about a waiting version goes away.
  async function refreshOfflineStatus() {
    const worker = (swRegistration && swRegistration.active) || navigator.serviceWorker.controller;
    const status = await askOfflineStatus(worker, OFFLINE_STATUS_TIMEOUT_MS);
    if (status && status.ready) setOffline("ready", status.version, "");
    else setOffline("failed", status ? status.version : null,
      status ? "缓存未写入：" + (status.missing || []).join("、") : "读不到离线资源状态");
  }

  function retryOffline() {
    if (swRegistration) {
      swRegistration.update().catch(() => {});
    }
    prepareOffline();
  }

  // --- first-run guide -------------------------------------------------------
  function guideDismissed() {
    try {
      return localStorage.getItem(GUIDE_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  function renderGuide(hasDoc) {
    const guide = $("first-run-guide");
    if (!guide) return;
    guide.hidden = hasDoc || guideDismissed();
  }

  function parseErr(text) {
    if (typeof text !== "string" || !text.startsWith("ERR\t")) return null;
    const parts = text.split("\t");
    return { code: parts[1] || "unknown", detail: parts[2] || "" };
  }

  function errText(err) {
    return ERROR_TEXT[err.code] || ("操作失败（" + err.code + "）");
  }

  function parseView(text) {
    const lines = text.split("\n").filter((line) => line !== "");
    const head = lines[0].split("\t");
    const items = lines.slice(1).map((line) => {
      const f = line.split("\t");
      return { id: f[1], status: f[2], title: f[3], tags: f.slice(4) };
    });
    return {
      doc: head[1],
      total: Number(head[2]),
      checked: Number(head[3]),
      issues: Number(head[4]),
      pending: Number(head[5]),
      filter: head[6],
      writer: head[7],
      items: items,
    };
  }

  function parsePreview(text) {
    const lines = text.split("\n").filter((line) => line !== "");
    const head = lines[0].split("\t");
    const rows = lines.slice(1).map((line) => {
      const f = line.split("\t");
      return { kind: f[0], id: f[1], status: f[2], title: f[3], tags: f.slice(4) };
    });
    return {
      newCount: Number(head[1]),
      changedCount: Number(head[2]),
      total: Number(head[3]),
      checked: Number(head[4]),
      issues: Number(head[5]),
      pending: Number(head[6]),
      rows: rows,
    };
  }

  function formatTime(ts) {
    if (!ts) return "";
    try {
      return new Date(ts).toLocaleTimeString("zh-CN", { hour12: false });
    } catch (e) {
      return new Date(ts).toISOString().slice(11, 19);
    }
  }

  function showMessage(text, kind) {
    const node = $("message");
    if (!text) {
      node.hidden = true;
      node.textContent = "";
      node.removeAttribute("data-kind");
      return;
    }
    node.hidden = false;
    node.textContent = text;
    node.dataset.kind = kind || "info";
  }

  function clearMessage() {
    showMessage("", "info");
  }

  function getWriter() {
    let value = "";
    try {
      value = localStorage.getItem(WRITER_KEY) || "";
    } catch (e) {}
    if (!value) {
      const bytes = new Uint8Array(6);
      if (window.crypto && window.crypto.getRandomValues) {
        window.crypto.getRandomValues(bytes);
      } else {
        for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
      }
      value = "dev-" + Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
      try {
        localStorage.setItem(WRITER_KEY, value);
      } catch (e) {}
    }
    return value;
  }

  function newDocId() {
    const rand = Math.floor(Math.random() * 0xffff).toString(36);
    return "round-" + Date.now().toString(36) + "-" + rand;
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(STORE)) {
          database.createObjectStore(STORE);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("IndexedDB 打开失败"));
    });
  }

  function loadStored() {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, "readonly");
      const request = tx.objectStore(STORE).get(KEY);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error || new Error("IndexedDB 读取失败"));
    });
  }

  function normalizeRevision(stored) {
    if (!stored) return 0;
    return (typeof stored.revision === "number" && stored.revision > 0) ? stored.revision : 1;
  }

  function staleRecordError() {
    const error = new Error("本机记录已在其他标签页更新");
    error.code = "stale_record";
    return error;
  }

  function persistRecord(record, expectedRevision) {
    return new Promise((resolve, reject) => {
      let tx;
      try {
        tx = db.transaction(STORE, "readwrite");
      } catch (e) {
        reject(e);
        return;
      }
      let simulated = false;
      let stale = false;
      let nextRevision = expectedRevision + 1;
      tx.oncomplete = () => resolve(nextRevision);
      tx.onerror = () => reject(tx.error || new Error("IndexedDB 写入失败"));
      tx.onabort = () => reject(stale ? staleRecordError()
        : (tx.error || new Error(simulated ? "模拟存储失败" : "IndexedDB 写入被中止")));
      if (failStorageBudget > 0) {
        failStorageBudget -= 1;
        simulated = true;
        tx.abort();
        return;
      }
      const store = tx.objectStore(STORE);
      const getRequest = store.get(KEY);
      getRequest.onsuccess = () => {
        const stored = getRequest.result;
        const storedRevision = normalizeRevision(stored);
        const matches = expectedRevision === 0
          ? !stored
          : (stored && storedRevision === expectedRevision);
        if (!matches) {
          stale = true;
          try { tx.abort(); } catch (e) { reject(staleRecordError()); }
          return;
        }
        nextRevision = storedRevision + 1;
        store.put({ record: record, savedAt: Date.now(), revision: nextRevision }, KEY);
      };
    });
  }

  function persistNext(record) {
    const run = writeQueue.then(() => persistRecord(record, storageRevision)).then((nextRevision) => {
      storageRevision = nextRevision;
      return nextRevision;
    });
    writeQueue = run.then(() => undefined, () => undefined);
    return run;
  }

  function acquireLock() {
    if (!navigator.locks || !navigator.locks.request) {
      return Promise.resolve({ ok: true, release() {} });
    }
    return new Promise((resolve) => {
      navigator.locks.request(LOCK_NAME, { ifAvailable: true }, (lock) => {
        if (!lock) {
          resolve({ ok: false, release() {} });
          return;
        }
        let done;
        const held = new Promise((finish) => { done = finish; });
        resolve({ ok: true, release: () => done() });
        return held;
      }).catch(() => resolve({ ok: true, release() {} }));
    });
  }

  function releaseLock() {
    if (lockHandle) {
      try { lockHandle.release(); } catch (e) {}
      lockHandle = null;
    }
  }

  function inputDisabled() {
    return readonly || lockPending;
  }

  function closeModal() {
    $("modal").hidden = true;
    modalHandler = null;
    previewBase = null;
  }

  function openModal(title, bodyNode, confirmLabel, onConfirm) {
    $("modal-title").textContent = title;
    const body = $("modal-body");
    body.textContent = "";
    body.appendChild(bodyNode);
    $("modal-confirm").textContent = confirmLabel || "确认";
    $("modal-cancel").textContent = "取消";
    modalHandler = onConfirm;
    $("modal").hidden = false;
  }

  function buildPreviewBody(headText, rows, emptyText) {
    const wrap = document.createElement("div");
    const p = document.createElement("p");
    p.textContent = headText;
    wrap.appendChild(p);
    if (!rows || rows.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = emptyText || "没有新增或变更项。";
      wrap.appendChild(empty);
      return wrap;
    }
    const list = document.createElement("ul");
    list.className = "preview-list";
    for (const row of rows) {
      const li = document.createElement("li");
      li.className = "preview-item";
      const kind = document.createElement("span");
      kind.className = "preview-kind " + (row.kind === "NEW" ? "new" : "changed");
      kind.textContent = row.kind === "NEW" ? "新增" : "变更";
      li.appendChild(kind);
      const text = document.createElement("span");
      text.className = "preview-detail";
      text.textContent = row.title + " · " + (STATUS_TEXT[row.status] || row.status) +
        (row.tags.length ? " · " + row.tags.join("、") : "");
      li.appendChild(text);
      list.appendChild(li);
    }
    wrap.appendChild(list);
    return wrap;
  }

  function renderRow(item, disabled) {
    const li = document.createElement("li");
    li.className = "item";
    li.dataset.id = item.id;
    li.dataset.status = item.status;
    li.dataset.readonly = disabled ? "1" : "0";

    const head = document.createElement("div");
    head.className = "item-head";
    const titleWrap = document.createElement("div");
    const title = document.createElement("span");
    title.className = "item-title";
    title.textContent = item.title;
    const id = document.createElement("span");
    id.className = "item-id";
    id.textContent = item.id;
    titleWrap.appendChild(title);
    titleWrap.appendChild(id);
    head.appendChild(titleWrap);
    const badge = document.createElement("span");
    badge.className = "status-badge";
    badge.dataset.status = item.status;
    badge.textContent = STATUS_LABEL[item.status] || item.status;
    head.appendChild(badge);
    li.appendChild(head);

    const actions = document.createElement("div");
    actions.className = "item-actions";
    const okBtn = document.createElement("button");
    okBtn.type = "button";
    okBtn.className = "btn btn-ok btn-set-ok";
    okBtn.textContent = "正常";
    okBtn.dataset.active = item.status === "ok" ? "1" : "0";
    okBtn.setAttribute("aria-pressed", item.status === "ok" ? "true" : "false");
    okBtn.disabled = disabled;
    okBtn.addEventListener("click", () => applyDomain(core.set_status(currentRecord, item.id, "ok")));
    const issueBtn = document.createElement("button");
    issueBtn.type = "button";
    issueBtn.className = "btn btn-issue btn-set-issue";
    issueBtn.textContent = "异常";
    issueBtn.dataset.active = item.status === "issue" ? "1" : "0";
    issueBtn.setAttribute("aria-pressed", item.status === "issue" ? "true" : "false");
    issueBtn.disabled = disabled;
    issueBtn.addEventListener("click", () => applyDomain(core.set_status(currentRecord, item.id, "issue")));
    const renameBtn = document.createElement("button");
    renameBtn.type = "button";
    renameBtn.className = "btn btn-rename";
    renameBtn.textContent = "改名";
    renameBtn.setAttribute("aria-expanded", "false");
    renameBtn.disabled = disabled;
    actions.appendChild(okBtn);
    actions.appendChild(issueBtn);
    actions.appendChild(renameBtn);
    li.appendChild(actions);

    if (item.tags.length > 0) {
      const tags = document.createElement("div");
      tags.className = "tags";
      for (const tagText of item.tags) {
        const chip = document.createElement("span");
        chip.className = "tag";
        const label = document.createElement("span");
        label.textContent = tagText;
        chip.appendChild(label);
        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "tag-remove";
        removeBtn.setAttribute("aria-label", "删除标签 " + tagText);
        removeBtn.textContent = "×";
        removeBtn.disabled = disabled;
        removeBtn.addEventListener("click", () => applyDomain(core.remove_tag(currentRecord, item.id, tagText)));
        chip.appendChild(removeBtn);
        tags.appendChild(chip);
      }
      li.appendChild(tags);
    }

    const tagForm = document.createElement("form");
    tagForm.className = "tag-form";
    const tagInput = document.createElement("input");
    tagInput.className = "tag-input";
    tagInput.type = "text";
    tagInput.maxLength = 40;
    tagInput.placeholder = "异常描述（如 温度偏高）";
    tagInput.setAttribute("aria-label", "为 " + item.title + " 添加异常描述");
    tagInput.disabled = disabled;
    const addTagBtn = document.createElement("button");
    addTagBtn.type = "submit";
    addTagBtn.className = "btn btn-small btn-add-tag";
    addTagBtn.textContent = "添加";
    addTagBtn.disabled = disabled;
    tagForm.appendChild(tagInput);
    tagForm.appendChild(addTagBtn);
    tagForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (disabled) return;
      applyDomain(core.add_tag(currentRecord, item.id, tagInput.value));
    });
    li.appendChild(tagForm);

    const renameForm = document.createElement("form");
    renameForm.className = "rename-form";
    renameForm.hidden = true;
    const renameInput = document.createElement("input");
    renameInput.className = "rename-input";
    renameInput.type = "text";
    renameInput.maxLength = 60;
    renameInput.value = item.title;
    renameInput.setAttribute("aria-label", "修改名称");
    renameInput.disabled = disabled;
    const saveNameBtn = document.createElement("button");
    saveNameBtn.type = "submit";
    saveNameBtn.className = "btn btn-small btn-rename-save";
    saveNameBtn.textContent = "保存名称";
    saveNameBtn.disabled = disabled;
    const cancelNameBtn = document.createElement("button");
    cancelNameBtn.type = "button";
    cancelNameBtn.className = "btn btn-small btn-rename-cancel";
    cancelNameBtn.textContent = "取消";
    renameForm.appendChild(renameInput);
    renameForm.appendChild(saveNameBtn);
    renameForm.appendChild(cancelNameBtn);
    renameBtn.addEventListener("click", () => {
      renameForm.hidden = !renameForm.hidden;
      renameBtn.setAttribute("aria-expanded", renameForm.hidden ? "false" : "true");
      if (!renameForm.hidden) renameInput.focus();
    });
    cancelNameBtn.addEventListener("click", () => {
      renameForm.hidden = true;
      renameBtn.setAttribute("aria-expanded", "false");
    });
    renameForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (disabled) return;
      applyDomain(core.rename_item(currentRecord, item.id, renameInput.value));
    });
    li.appendChild(renameForm);

    return li;
  }

  function renderSummaryItem(item, kind) {
    const li = document.createElement("li");
    li.className = "summary-item";
    li.dataset.id = item.id;
    li.dataset.status = item.status;
    const head = document.createElement("div");
    head.className = "item-head";
    const title = document.createElement("span");
    title.className = "item-title";
    title.textContent = item.title;
    head.appendChild(title);
    const badge = document.createElement("span");
    badge.className = "status-badge";
    badge.dataset.status = item.status;
    badge.textContent = STATUS_LABEL[item.status] || item.status;
    head.appendChild(badge);
    li.appendChild(head);
    const id = document.createElement("span");
    id.className = "item-id";
    id.textContent = item.id;
    li.appendChild(id);
    if (item.tags.length > 0) {
      const tags = document.createElement("div");
      tags.className = "tags";
      for (const tagText of item.tags) {
        const chip = document.createElement("span");
        chip.className = "tag";
        chip.textContent = tagText;
        tags.appendChild(chip);
      }
      li.appendChild(tags);
    }
    void kind;
    return li;
  }

  function renderStatuses() {
    const savedText = recordDamaged
      ? "本机记录无法读取；原始记录已原样保留"
      : saveState.status === "saved"
        ? "已保存到本机 " + formatTime(saveState.at)
        : saveState.status === "saving"
          ? "正在保存到本机…"
          : saveState.status === "failed"
            ? "未保存到本机：" + saveState.message
            : "尚未保存到本机";
    const saveStateAttr = recordDamaged ? "failed"
      : saveState.status === "failed" ? "failed"
        : saveState.status === "saved" && savedRecord === currentRecord ? "saved"
          : saveState.status === "saving" ? "saving" : "pending";
    for (const id of ["save-status", "handover-save-status", "home-save-status"]) {
      const node = $(id);
      if (!node) continue;
      node.textContent = savedText;
      node.dataset.state = saveStateAttr;
    }
    const showRetry = saveState.status === "failed" && currentRecord !== "" && !readonly &&
      !conflict && !recordDamaged;
    for (const id of ["retry-save", "handover-retry-save"]) {
      const node = $(id);
      if (!node) continue;
      node.hidden = !showRetry;
      node.disabled = !showRetry;
    }
    let exportText = "尚未导出";
    let exportState = "pending";
    if (lastExport.at) {
      if (lastExport.record === savedRecord && savedRecord === currentRecord && saveState.status === "saved") {
        exportText = "已导出 " + formatTime(lastExport.at) + "：" + lastExport.filename;
        exportState = recordDamaged ? "pending" : "saved";
      } else {
        exportText = "已导出 " + formatTime(lastExport.at) + "；之后有修改，需重新导出";
        exportState = recordDamaged ? "pending" : "stale";
      }
    }
    const handoverExport = $("handover-export-status");
    if (handoverExport) {
      handoverExport.textContent = exportText;
      handoverExport.dataset.state = exportState;
    }
    // The home page shows the same two facts side by side: saved on this
    // device is one thing, a handover file handed over is another.
    const homeExport = $("home-export-status");
    if (homeExport) {
      homeExport.textContent = "交班文件：" + exportText;
      homeExport.dataset.state = exportState;
    }
    const exportBtn = $("export-btn");
    if (exportBtn) {
      exportBtn.disabled = recordDamaged || !currentRecord || saveState.status !== "saved" ||
        savedRecord !== currentRecord;
    }
  }

  function updateControls() {
    const banner = $("readonly-banner");
    banner.hidden = !readonly;
    banner.textContent = conflict
      ? "本机记录已在其他标签页更新，本页只读。请刷新后继续。"
      : "本机记录已在另一个标签页打开，本页只读。请关闭其他标签页后刷新。";
    const usableDoc = currentRecord !== "" && !recordDamaged;
    document.body.dataset.hasDoc = usableDoc ? "1" : "0";
    $("new-round-btn").disabled = inputDisabled();
    $("continue-btn").disabled = !usableDoc || lockPending;
    $("home-import-btn").disabled = inputDisabled() || recordDamaged;
    $("handover-import-btn").disabled = inputDisabled() || recordDamaged;
    for (const btn of document.querySelectorAll(".nav-btn")) {
      if (btn.dataset.route !== "home") btn.disabled = !usableDoc;
    }
  }

  function setProgress(prefix, total, checked, issues) {
    const okNode = $(prefix + "-progress-ok");
    const issueNode = $(prefix + "-progress-issue");
    if (!okNode || !issueNode) return;
    const okCount = Math.max(0, checked - issues);
    okNode.style.width = total > 0 ? ((okCount / total) * 100).toFixed(2) + "%" : "0%";
    issueNode.style.width = total > 0 ? ((issues / total) * 100).toFixed(2) + "%" : "0%";
  }

  function renderAll() {
    if (!core) return;
    const hasDoc = currentRecord !== "";
    renderGuide(hasDoc);
    const damagedPanel = $("damaged-record");
    if (damagedPanel) damagedPanel.hidden = !recordDamaged;
    $("home-empty").hidden = hasDoc;
    $("home-current").hidden = !hasDoc || recordDamaged;
    if (recordDamaged) {
      docInfo = null;
      $("item-list").textContent = "";
      $("handover-issues").textContent = "";
      $("handover-pending").textContent = "";
      updateControls();
      renderStatuses();
      return;
    }
    if (!hasDoc) {
      docInfo = null;
      $("item-list").textContent = "";
      $("handover-issues").textContent = "";
      $("handover-pending").textContent = "";
      updateControls();
      renderStatuses();
      return;
    }
    const allText = core.view(currentRecord, "all");
    const allErr = parseErr(allText);
    if (allErr) {
      showMessage(errText(allErr), "error");
      return;
    }
    const all = parseView(allText);
    docInfo = all;

    $("home-doc-id").textContent = all.doc;
    $("home-writer").textContent = all.writer;
    $("home-summary").textContent =
      "已检 " + all.checked + "/" + all.total + " · 异常 " + all.issues + " · 待检 " + all.pending;
    $("list-doc-id").textContent = all.doc;
    const listWriterChip = $("list-writer-chip");
    listWriterChip.textContent = "";
    const writerLabel = document.createElement("span");
    writerLabel.className = "writer-label";
    writerLabel.textContent = "本机身份";
    const writerVal = document.createElement("span");
    writerVal.className = "mono writer-val";
    writerVal.textContent = all.writer;
    listWriterChip.appendChild(writerLabel);
    listWriterChip.appendChild(document.createTextNode(" "));
    listWriterChip.appendChild(writerVal);

    $("count-total").textContent = String(all.total);
    $("count-checked").textContent = String(all.checked);
    $("count-issues").textContent = String(all.issues);
    $("count-pending").textContent = String(all.pending);
    $("handover-doc-id").textContent = all.doc;
    $("handover-total").textContent = String(all.total);
    $("handover-checked").textContent = String(all.checked);
    $("handover-issues-total").textContent = String(all.issues);
    $("handover-pending-total").textContent = String(all.pending);

    const hasIssues = all.issues > 0 ? "1" : "0";
    const listIssueCell = $("list-count-issue-cell");
    if (listIssueCell) listIssueCell.dataset.nonzero = hasIssues;
    const handoverIssueCell = $("handover-count-issue-cell");
    if (handoverIssueCell) handoverIssueCell.dataset.nonzero = hasIssues;

    setProgress("home", all.total, all.checked, all.issues);
    setProgress("list", all.total, all.checked, all.issues);
    setProgress("handover", all.total, all.checked, all.issues);

    for (const btn of document.querySelectorAll(".filter-btn")) {
      btn.setAttribute("aria-pressed", btn.dataset.filter === viewFilter ? "true" : "false");
    }

    const listText = core.view(currentRecord, viewFilter);
    const listErr = parseErr(listText);
    const listNode = $("item-list");
    listNode.textContent = "";
    if (!listErr) {
      const filtered = parseView(listText);
      const disabled = inputDisabled();
      for (const item of filtered.items) {
        listNode.appendChild(renderRow(item, disabled));
      }
      $("list-empty").hidden = filtered.items.length !== 0;
    } else {
      $("list-empty").hidden = true;
    }

    const issueText = core.view(currentRecord, "issue");
    const pendingText = core.view(currentRecord, "pending");
    const issueNode = $("handover-issues");
    const pendingNode = $("handover-pending");
    issueNode.textContent = "";
    pendingNode.textContent = "";
    let issueCount = 0;
    let pendingCount = 0;
    if (!parseErr(issueText)) {
      const issues = parseView(issueText).items;
      issueCount = issues.length;
      for (const item of issues) issueNode.appendChild(renderSummaryItem(item, "issue"));
    }
    if (!parseErr(pendingText)) {
      const pendings = parseView(pendingText).items;
      pendingCount = pendings.length;
      for (const item of pendings) pendingNode.appendChild(renderSummaryItem(item, "pending"));
    }
    const issuePill = $("handover-issue-count");
    issuePill.textContent = String(issueCount);
    issuePill.dataset.nonzero = issueCount > 0 ? "1" : "0";
    $("handover-pending-count").textContent = String(pendingCount);
    $("handover-issues-empty").hidden = issueCount !== 0;
    $("handover-pending-empty").hidden = pendingCount !== 0;

    updateControls();
    renderStatuses();
  }

  function setRoute(next) {
    if (next !== "home" && (currentRecord === "" || recordDamaged)) next = "home";
    const changed = route !== next;
    route = next;
    $("home-view").hidden = route !== "home";
    $("list-view").hidden = route !== "list";
    $("handover-view").hidden = route !== "handover";
    for (const btn of document.querySelectorAll(".nav-btn")) {
      if (btn.dataset.route === route) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    }
    renderAll();
    if (changed) {
      window.scrollTo(0, 0);
    }
  }

  function markStaleConflict() {
    conflict = true;
    readonly = true;
    releaseLock();
    saveState = { status: "failed", at: null, message: "本机记录已在其他标签页更新" };
    showMessage("本机记录已在其他标签页更新，本页修改未保存；请刷新后继续。", "error");
    renderAll();
  }

  async function commitRecord(newRecord) {
    if (readonly || lockPending) {
      showMessage("本页当前只读或正在锁定巡检单，请稍后重试", "error");
      return false;
    }
    if (newRecord === currentRecord) {
      renderAll();
      return true;
    }
    currentRecord = newRecord;
    saveState = { status: "saving", at: null, message: "" };
    renderAll();
    const rec = newRecord;
    try {
      await persistNext(rec);
      savedRecord = rec;
      savedAt = Date.now();
      if (currentRecord === rec) {
        saveState = { status: "saved", at: savedAt, message: "" };
      }
      renderStatuses();
      return true;
    } catch (error) {
      if (error && error.code === "stale_record") {
        markStaleConflict();
        return false;
      }
      if (currentRecord === rec) {
        saveState = {
          status: "failed",
          at: null,
          message: (error && error.message) ? error.message : String(error),
        };
      }
      renderStatuses();
      return false;
    }
  }

  async function retrySave() {
    if (!currentRecord || readonly || lockPending || conflict) return;
    const rec = currentRecord;
    saveState = { status: "saving", at: null, message: "" };
    renderStatuses();
    try {
      await persistNext(rec);
      savedRecord = rec;
      savedAt = Date.now();
      if (currentRecord === rec) {
        saveState = { status: "saved", at: savedAt, message: "" };
      }
      renderStatuses();
    } catch (error) {
      if (error && error.code === "stale_record") {
        markStaleConflict();
        return;
      }
      if (currentRecord === rec) {
        saveState = {
          status: "failed",
          at: null,
          message: (error && error.message) ? error.message : String(error),
        };
      }
      renderStatuses();
    }
  }

  async function applyDomain(result) {
    clearMessage();
    const error = parseErr(result);
    if (error) {
      showMessage(errText(error), "error");
      return false;
    }
    return await commitRecord(result);
  }

  function confirmNewRound() {
    clearMessage();
    const record = core.new_round(writer, newDocId(), DEFAULT_ITEMS.join("\n"));
    const error = parseErr(record);
    if (error) {
      showMessage(errText(error), "error");
      return;
    }
    const proceed = async () => {
      closeModal();
      recordDamaged = false;
      await commitRecord(record);
      setRoute("list");
    };
    if (recordDamaged) {
      const body = document.createElement("div");
      const p = document.createElement("p");
      p.textContent = "本机记录已损坏，无法读取。新建将替换本机记录，原始损坏记录不再保留在本机。";
      const p2 = document.createElement("p");
      p2.className = "muted";
      p2.textContent = "如需留存原始记录，请先取消并点「下载原始记录备份」。";
      body.appendChild(p);
      body.appendChild(p2);
      openModal("替换损坏的本机记录？", body, "新建并替换", proceed);
    } else if (currentRecord !== "") {
      const body = document.createElement("div");
      const p = document.createElement("p");
      p.textContent = "本机已有巡检单（" + (docInfo ? docInfo.doc : "当前单据") +
        "）。新建将替换本机当前记录，不会自动合并旧数据。";
      const p2 = document.createElement("p");
      p2.className = "muted";
      p2.textContent = "如需保留旧记录，请先到交班页导出文件。";
      body.appendChild(p);
      body.appendChild(p2);
      openModal("替换当前巡检单？", body, "新建并替换", proceed);
    } else {
      proceed();
    }
  }

  async function handleImportFile(file) {
    clearMessage();
    if (!file) return;
    if (recordDamaged) {
      showMessage(
        "本机记录已损坏，无法合并导入。请先下载原始记录备份并新建巡检，或换用另一台设备导入交班文件。",
        "error",
      );
      return;
    }
    let snapshot = "";
    try {
      snapshot = await file.text();
    } catch (e) {
      showMessage("无法读取文件：" + (e && e.message ? e.message : e), "error");
      return;
    }
    if (currentRecord === "") {
      const result = core.preview_new(snapshot, writer);
      const error = parseErr(result);
      if (error) {
        showMessage(errText(error), "error");
        return;
      }
      const preview = parsePreview(result);
      previewBase = { mode: "new", snapshot: snapshot, baseRecord: "", fileName: file.name };
      const head = "将以本机新身份 " + writer + " 接收这张巡检单：新增 " +
        preview.newCount + " 项（共 " + preview.total + " 项）。";
      const body = buildPreviewBody(head, preview.rows, "文件中没有检查项。");
      openModal("导入交班文件", body, "确认接收", async () => {
        if (currentRecord !== "") {
          closeModal();
          showMessage("预览期间本机已有巡检单，请重新导入并预览", "error");
          return;
        }
        const importResult = core.import_new(snapshot, writer);
        const importError = parseErr(importResult);
        if (importError) {
          closeModal();
          showMessage(errText(importError), "error");
          return;
        }
        closeModal();
        const ok = await applyDomain(importResult);
        setRoute("list");
        if (ok) {
          showMessage("已在本机接收巡检单（新身份 " + writer + "）", "ok");
        }
      });
      return;
    }
    const result = core.preview_import(currentRecord, snapshot);
    const error = parseErr(result);
    if (error) {
      showMessage(errText(error), "error");
      return;
    }
    const preview = parsePreview(result);
    previewBase = { mode: "merge", snapshot: snapshot, baseRecord: currentRecord, fileName: file.name };
    const head = "新增 " + preview.newCount + " 项，变更 " + preview.changedCount +
      " 项。合并后共 " + preview.total + " 项：已检 " + preview.checked +
      "，异常 " + preview.issues + "，待检 " + preview.pending + "。";
    const body = buildPreviewBody(head, preview.rows,
      "没有新增或变更项（确认合并不改变本机记录，也不会重复计数）。");
    openModal("导入交班文件预览", body, "确认合并", async () => {
      const base = previewBase ? previewBase.baseRecord : "";
      if (currentRecord !== base) {
        closeModal();
        showMessage("本机在预览期间有新修改，已取消合并；请重新导入并预览", "error");
        return;
      }
      const mergeResult = core.apply_import(currentRecord, snapshot);
      const mergeError = parseErr(mergeResult);
      if (mergeError) {
        closeModal();
        showMessage(errText(mergeError), "error");
        return;
      }
      closeModal();
      const ok = await applyDomain(mergeResult);
      if (ok) showMessage("已合并交班文件", "ok");
    });
  }

  function exportHandover() {
    clearMessage();
    if (!currentRecord) {
      showMessage("还没有可导出的巡检单", "error");
      return;
    }
    if (saveState.status !== "saved" || savedRecord !== currentRecord) {
      showMessage("本机尚未保存成功，请先重试保存再导出", "error");
      return;
    }
    const snapshot = core.export_snapshot(savedRecord);
    const error = parseErr(snapshot);
    if (error) {
      showMessage(errText(error), "error");
      return;
    }
    const allText = core.view(savedRecord, "all");
    const all = parseView(allText);
    const safeDoc = all.doc.replace(/[^A-Za-z0-9._-]/g, "_");
    const safeWriter = all.writer.replace(/[^A-Za-z0-9._-]/g, "_");
    const filename = "rounds-" + safeDoc + "-" + safeWriter + ".rounds";
    const blob = new Blob([snapshot], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    lastExport = { record: savedRecord, at: Date.now(), filename: filename };
    renderStatuses();
    showMessage("已导出交班文件：" + filename, "ok");
  }

  // R06-C: the damaged stored record is kept exactly as it is; this only lets
  // the user download those original bytes for inspection before deciding to
  // start over.  It is not a handover file (it carries the local identity).
  function exportDamagedRecord() {
    clearMessage();
    if (!recordDamaged || !currentRecord) {
      showMessage("没有可导出的原始本机记录", "error");
      return;
    }
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = "rounds-damaged-record-" + stamp + ".txt";
    const blob = new Blob([currentRecord], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showMessage("已导出原始记录备份：" + filename, "ok");
  }

  function bindEvents() {
    $("new-round-btn").addEventListener("click", confirmNewRound);
    $("continue-btn").addEventListener("click", () => setRoute("list"));
    $("home-import-btn").addEventListener("click", () => $("import-file").click());
    $("handover-import-btn").addEventListener("click", () => $("import-file").click());
    $("export-btn").addEventListener("click", exportHandover);
    $("export-raw-btn").addEventListener("click", exportDamagedRecord);
    $("retry-save").addEventListener("click", retrySave);
    $("handover-retry-save").addEventListener("click", retrySave);
    $("import-file").addEventListener("change", async (event) => {
      const input = event.target;
      const file = input.files && input.files[0];
      input.value = "";
      await handleImportFile(file);
    });
    for (const btn of document.querySelectorAll(".nav-btn")) {
      btn.addEventListener("click", () => setRoute(btn.dataset.route));
    }
    for (const btn of document.querySelectorAll(".filter-btn")) {
      btn.addEventListener("click", () => {
        viewFilter = btn.dataset.filter || "all";
        renderAll();
      });
    }
    $("modal-cancel").addEventListener("click", () => closeModal());
    $("modal-backdrop").addEventListener("click", () => closeModal());
    $("modal-confirm").addEventListener("click", () => {
      const handler = modalHandler;
      if (handler) handler();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !$("modal").hidden) {
        closeModal();
      }
    });
    window.addEventListener("beforeunload", () => releaseLock());
    $("offline-retry").addEventListener("click", retryOffline);
    $("guide-dismiss").addEventListener("click", () => {
      try {
        localStorage.setItem(GUIDE_KEY, "1");
      } catch (e) {}
      renderGuide(currentRecord !== "");
    });
    window.addEventListener("online", renderStatusStrip);
    window.addEventListener("offline", renderStatusStrip);
    if (navigator.serviceWorker) {
      // A worker announces its version once its cache is complete: for the
      // very first install that is the version about to activate, for an
      // update the version waiting for the pages on the old one.  The
      // announcement may arrive before or after this page has asked the
      // worker in control for its state, so it is only recorded here.
      navigator.serviceWorker.addEventListener("message", (event) => {
        const data = event.data;
        if (data && data.type === "offline-installed") {
          installedVersion = String(data.version);
          renderStatusStrip();
        }
      });
    }
  }

  async function init() {
    core = globalThis.MoonRounds;
    if (!core) {
      showMessage("领域脚本 rounds_core.js 尚未加载", "error");
      return;
    }
    writer = getWriter();
    bindEvents();
    renderStatusStrip();
    prepareOffline();
    try {
      db = await openDb();
      const stored = await loadStored();
      const hasStored = stored && typeof stored.record === "string" && stored.record !== "";
      storageRevision = hasStored ? normalizeRevision(stored) : 0;
      const lock = await acquireLock();
      lockHandle = lock.ok ? lock : null;
      readonly = !lock.ok;
      if (hasStored) {
        currentRecord = stored.record;
        savedRecord = stored.record;
        savedAt = stored.savedAt || null;
        recordDamaged = !!parseErr(core.view(stored.record, "all"));
        saveState = { status: "saved", at: savedAt, message: "" };
      } else {
        recordDamaged = false;
        saveState = { status: "idle", at: null, message: "" };
      }
      renderAll();
      setRoute("home");
      document.body.dataset.ready = "1";
    } catch (error) {
      showMessage("初始化本机存储失败：" + (error && error.message ? error.message : error), "error");
      document.body.dataset.ready = "1";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
