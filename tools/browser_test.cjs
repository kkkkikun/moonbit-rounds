// End-to-end browser checks for 巡记 (R02/R03/R04/H01/H02/H06/R06/R06-A/R06-C).
// Runs Windows Node + installed Chrome via playwright-core; static server serves ./web.
// Usage: node tools/browser_test.cjs [--screenshots <dir>] [--only r02|r03|h01|h02|h06|r06|r06a|r06c]

"use strict";

const http = require("http");
const fs = require("fs");
const os = require("os");
const path = require("path");

const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";
let playwright;
try {
  playwright = require("playwright-core");
} catch (error) {
  playwright = require(process.env.PLAYWRIGHT_CORE || "C:/Users/kikun/node_modules/playwright-core");
}
const { chromium } = playwright;

const WEB_DIR = path.join(__dirname, "..", "web");
const SAMPLES_DIR = path.join(__dirname, "..", "samples");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".rounds": "text/plain; charset=utf-8",
};

let screenshotDir = null;
let testsRun = 0;
let swOverride = null;
// R06 fault knobs for the static server: every file (and the worker script)
// is answered after `assetDelayMs`, and the pathnames in `assetFailures` get
// a 404 — what a weak network and a cache write that cannot complete look
// like to the service worker.
let assetDelayMs = 0;
const assetFailures = new Set();

function assert(condition, message) {
  if (!condition) {
    throw new Error("assertion failed: " + message);
  }
}

function assertEqual(actual, expected, label) {
  if (actual !== expected) {
    throw new Error("assertion failed: " + label + " expected " + JSON.stringify(expected) +
      " got " + JSON.stringify(actual));
  }
}

function startServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      let pathname = "/";
      try {
        pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
      } catch (e) {
        res.writeHead(400);
        res.end("bad request");
        return;
      }
      if (pathname === "/") pathname = "/index.html";
      if (pathname === "/__h06_seed") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache" });
        res.end("<!doctype html><html><body data-ready=\"1\"><p>seed</p></body></html>");
        return;
      }
      if (pathname === "/__h06_trap") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" });
        res.end("from-network");
        return;
      }
      if (pathname === "/sw.js" && swOverride !== null) {
        res.writeHead(200, { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-cache" });
        res.end(swOverride);
        return;
      }
      const file = path.normalize(path.join(WEB_DIR, pathname));
      if (!file.startsWith(WEB_DIR)) {
        res.writeHead(403);
        res.end("forbidden");
        return;
      }
      const sendFile = () => {
        if (assetFailures.has(pathname)) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-cache" });
          res.end("not found (injected)");
          return;
        }
        fs.readFile(file, (err, data) => {
          if (err) {
            res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("not found");
            return;
          }
          res.writeHead(200, {
            "Content-Type": MIME[path.extname(file)] || "application/octet-stream",
            "Cache-Control": "no-cache",
          });
          res.end(data);
        });
      };
      if (assetDelayMs > 0) {
        setTimeout(sendFile, assetDelayMs);
      } else {
        sendFile();
      }
    });
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function launchProfile(profileDir, url, options) {
  const opts = options || {};
  fs.mkdirSync(profileDir, { recursive: true });
  const context = await chromium.launchPersistentContext(profileDir, {
    executablePath: CHROME,
    headless: true,
    viewport: { width: 390, height: 844 },
    acceptDownloads: true,
    args: ["--no-first-run", "--disable-features=Translate"],
  });
  if (opts.noWebLocks) {
    await context.addInitScript(() => {
      try { Object.defineProperty(Navigator.prototype, "locks", { get: () => undefined, configurable: true }); } catch (e) {}
      try { Object.defineProperty(navigator, "locks", { value: undefined, configurable: true }); } catch (e) {}
    });
  }
  const page = context.pages()[0] || (await context.newPage());
  if (opts.offline) await context.setOffline(true);
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('body[data-ready="1"]', { timeout: 15000 });
  return { context, page };
}

async function ensureServiceWorker(page) {
  await page.evaluate(async () => {
    if (!("serviceWorker" in navigator)) return;
    await navigator.serviceWorker.ready;
  });
  const controlled = await page.evaluate(() => !!navigator.serviceWorker.controller);
  if (!controlled) {
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForSelector('body[data-ready="1"]', { timeout: 15000 });
  }
  await page.waitForFunction(() => navigator.serviceWorker.controller !== null, null, { timeout: 10000 });
}

async function waitReady(page) {
  await page.waitForSelector('body[data-ready="1"]', { timeout: 15000 });
}

async function waitList(page) {
  await page.waitForSelector("#list-view:not([hidden])", { timeout: 10000 });
}

async function waitSaved(page) {
  await page.waitForFunction(() => {
    const node = document.querySelector("#save-status");
    return node && node.dataset.state === "saved";
  }, null, { timeout: 8000 });
}

async function waitRowsEnabled(page) {
  await page.waitForFunction(() => {
    const button = document.querySelector("#item-list .item .btn-set-ok");
    return button && !button.disabled;
  }, null, { timeout: 8000 });
}

async function shot(page, name, fullPage = false) {
  if (!screenshotDir) return;
  fs.mkdirSync(screenshotDir, { recursive: true });
  await page.screenshot({ path: path.join(screenshotDir, name), fullPage });
}

async function createRound(page) {
  await page.click("#new-round-btn");
  await waitList(page);
  await page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
  await waitSaved(page);
  await waitRowsEnabled(page);
}

async function writerOf(page) {
  const text = await page.locator("#list-writer-chip").textContent();
  return text.replace("本机身份", "").trim();
}

async function docOf(page) {
  return (await page.locator("#list-doc-id").textContent()).trim();
}

function row(page, id) {
  return page.locator(`#item-list .item[data-id="${id}"]`);
}

async function renameItem(page, id, title) {
  const target = row(page, id);
  await target.locator(".btn-rename").click();
  await target.locator(".rename-input").fill(title);
  await target.locator(".btn-rename-save").click();
  await page.waitForFunction(({ cardId, nextTitle }) => {
    const node = document.querySelector(`#item-list .item[data-id="${cardId}"] .item-title`);
    return node && node.textContent === nextTitle;
  }, { cardId: id, nextTitle: title }, { timeout: 8000 });
  await waitSaved(page);
}

async function setStatus(page, id, status) {
  const target = row(page, id);
  await target.locator(status === "ok" ? ".btn-set-ok" : ".btn-set-issue").click();
  const badgeText = status === "ok" ? "✓ 正常" : "! 异常";
  await page.waitForFunction(({ cardId, expected }) => {
    const node = document.querySelector(`#item-list .item[data-id="${cardId}"] .status-badge`);
    return node && node.textContent === expected;
  }, { cardId: id, expected: badgeText }, { timeout: 8000 });
  await waitSaved(page);
}

async function addTag(page, id, tag) {
  const target = row(page, id);
  await target.locator(".tag-input").fill(tag);
  await target.locator(".btn-add-tag").click();
  await page.waitForFunction(({ cardId, expected }) => {
    const node = document.querySelector(`#item-list .item[data-id="${cardId}"] .tags`);
    return node && node.textContent.includes(expected);
  }, { cardId: id, expected: tag }, { timeout: 8000 });
  await waitSaved(page);
}

async function countsOf(page) {
  return {
    total: Number(await page.locator("#count-total").textContent()),
    checked: Number(await page.locator("#count-checked").textContent()),
    issues: Number(await page.locator("#count-issues").textContent()),
    pending: Number(await page.locator("#count-pending").textContent()),
  };
}

async function handoverCountsOf(page) {
  await page.click('.nav-btn[data-route="handover"]');
  await page.waitForSelector("#handover-view:not([hidden])");
  return {
    total: Number(await page.locator("#handover-total").textContent()),
    checked: Number(await page.locator("#handover-checked").textContent()),
    issues: Number(await page.locator("#handover-issues-total").textContent()),
    pending: Number(await page.locator("#handover-pending-total").textContent()),
  };
}

async function exportFile(page, outPath) {
  await page.click('.nav-btn[data-route="handover"]');
  await page.waitForSelector("#handover-view:not([hidden])");
  await page.waitForFunction(() => {
    const button = document.querySelector("#export-btn");
    return button && !button.disabled;
  }, null, { timeout: 8000 });
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.click("#export-btn"),
  ]);
  await download.saveAs(outPath);
  return download.suggestedFilename();
}

async function waitModal(page) {
  await page.waitForSelector("#modal:not([hidden])", { timeout: 8000 });
}

async function modalText(page) {
  return (await page.locator("#modal-body").textContent()) || "";
}

async function confirmModal(page) {
  await page.click("#modal-confirm");
  await page.waitForSelector("#modal", { state: "hidden", timeout: 8000 });
}

async function cancelModal(page) {
  await page.click("#modal-cancel");
  await page.waitForSelector("#modal", { state: "hidden", timeout: 8000 });
}

async function upload(page, filePath) {
  await page.setInputFiles("#import-file", filePath);
}

async function storedSummary(page) {
  return await page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open("moonbit-rounds", 1);
    request.onerror = () => reject(request.error || new Error("open failed"));
    request.onsuccess = () => {
      const db = request.result;
      let tx;
      try {
        tx = db.transaction("state", "readonly");
      } catch (error) {
        reject(error);
        return;
      }
      const get = tx.objectStore("state").get("current");
      get.onerror = () => reject(get.error);
      get.onsuccess = () => {
        const stored = get.result;
        if (!stored || typeof stored.record !== "string" || stored.record === "") {
          resolve(null);
          return;
        }
        const viewText = globalThis.MoonRounds.view(stored.record, "all");
        const lines = viewText.split("\n").filter((line) => line !== "");
        const head = lines[0].split("\t");
        resolve({ doc: head[1], writer: head[7], text: viewText });
      };
    };
  }));
}

async function waitConflictOrReadonly(page) {
  await page.waitForFunction(() => {
    const banner = document.querySelector("#readonly-banner");
    const message = document.querySelector("#message");
    const status = document.querySelector("#save-status");
    return (banner && !banner.hidden) ||
      (message && !message.hidden && message.dataset.kind === "error") ||
      (status && status.dataset.state === "failed");
  }, null, { timeout: 8000 });
}

async function closeContext(context) {
  await context.close();
}

async function assertRowState(page, id, expected) {
  const target = row(page, id);
  const title = await target.locator(".item-title").textContent();
  const badge = await target.locator(".status-badge").textContent();
  const tagWrap = target.locator(".tags");
  const tagText = (await tagWrap.count()) ? ((await tagWrap.textContent()) || "") : "";
  if (expected.title !== undefined) assertEqual(title, expected.title, "title of " + id);
  if (expected.badge !== undefined) assertEqual(badge, expected.badge, "badge of " + id);
  if (expected.tag !== undefined) assert(tagText.includes(expected.tag), "tag " + expected.tag + " on " + id + " got " + tagText);
  if (expected.noTag !== undefined) assert(!tagText.includes(expected.noTag), "unexpected tag " + expected.noTag + " on " + id);
}

async function testR02(base, tmpDir) {
  console.log("[r02] offline editing, restart, storage failure, tab lock");
  const profile = path.join(tmpDir, "r02-main");
  let { context, page } = await launchProfile(profile, base);
  await ensureServiceWorker(page);
  await shot(page, "01-home-empty.png");
  await createRound(page);
  const writer = await writerOf(page);
  const doc = await docOf(page);
  assert(writer.startsWith("dev-"), "writer should be generated locally, got " + writer);
  const door = writer + "@1";
  const rack = writer + "@2";
  const power = writer + "@3";
  let titles = await page.locator("#item-list .item .item-title").allTextContents();
  assertEqual(titles.join("|"), "东门|机柜|备用电源", "initial pending order");
  assertEqual(JSON.stringify(await countsOf(page)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "initial counts");
  assertEqual(await page.locator("#save-status").getAttribute("data-state"), "saved", "saved state");

  await page.click('.filter-btn[data-filter="pending"]');
  assertEqual(await page.locator("#item-list .item").count(), 3, "pending filter");
  await page.click('.filter-btn[data-filter="issue"]');
  assertEqual(await page.locator("#item-list .item").count(), 0, "issue filter empty");
  assert(await page.locator("#list-empty").isVisible(), "empty filter message visible");
  await page.click('.filter-btn[data-filter="all"]');

  await setStatus(page, rack, "issue");
  await addTag(page, rack, "温度偏高");
  await assertRowState(page, rack, { title: "机柜", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(page)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "issue counts");
  await page.click('.filter-btn[data-filter="issue"]');
  assertEqual(await page.locator("#item-list .item").count(), 1, "issue filter 1");
  await page.click('.filter-btn[data-filter="pending"]');
  assertEqual(await page.locator("#item-list .item").count(), 2, "pending filter 2");
  await page.click('.filter-btn[data-filter="all"]');
  await renameItem(page, rack, "机柜 03");
  await assertRowState(page, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
  await shot(page, "02-list-issue.png");

  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload({ waitUntil: "domcontentloaded" });
  await waitReady(page);
  await page.click("#continue-btn");
  await waitList(page);
  await waitRowsEnabled(page);
  await assertRowState(page, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(page)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "offline reload counts");
  await setStatus(page, power, "ok");
  assertEqual(JSON.stringify(await countsOf(page)), JSON.stringify({ total: 3, checked: 2, issues: 1, pending: 1 }), "offline edit counts");
  await shot(page, "03-offline-edit.png");
  await closeContext(context);

  ({ context, page } = await launchProfile(profile, base, { offline: true }));
  await waitReady(page);
  await page.click("#continue-btn");
  await waitList(page);
  await waitRowsEnabled(page);
  await assertRowState(page, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(page)), JSON.stringify({ total: 3, checked: 2, issues: 1, pending: 1 }), "offline reopen counts");
  assertEqual(await page.locator("#list-doc-id").textContent(), doc, "doc id persisted");
  assertEqual(await writerOf(page), writer, "local writer persists across restart");
  await closeContext(context);

  // Simulated storage failure: must be visible, never report saved, retry succeeds.
  const failProfile = path.join(tmpDir, "r02-fail");
  ({ context, page } = await launchProfile(failProfile, base + "?failstorage=1"));
  await createRoundExpectFailure(page);
  const failState = await page.locator("#save-status").getAttribute("data-state");
  assertEqual(failState, "failed", "save failure state");
  const failText = (await page.locator("#save-status").textContent()) || "";
  assert(failText.includes("未保存"), "failure text mentions not saved: " + failText);
  assert(await page.locator("#retry-save").isVisible(), "retry button visible");
  assert(await page.locator("#retry-save").isEnabled(), "retry button enabled");
  await shot(page, "04-storage-failed.png");
  await page.click("#retry-save");
  await waitSaved(page);
  assert(await page.locator("#retry-save").isHidden(), "retry hidden after success");
  assert((await page.locator("#save-status").textContent()).includes("已保存到本机"), "saved text after retry");
  await closeContext(context);
  ({ context, page } = await launchProfile(failProfile, base));
  await page.click("#continue-btn");
  await waitList(page);
  await waitRowsEnabled(page);
  assertEqual(await page.locator("#item-list .item").count(), 3, "retry persisted record after restart");
  await closeContext(context);

  // Two tabs on same document: second tab read-only, first still editable.
  const lockProfile = path.join(tmpDir, "r02-lock");
  ({ context, page } = await launchProfile(lockProfile, base));
  await createRound(page);
  const lockWriter = await writerOf(page);
  const lockRack = lockWriter + "@2";
  const page2 = await context.newPage();
  await page2.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(page2);
  await page2.waitForFunction(() => !document.querySelector("#readonly-banner").hidden, null, { timeout: 8000 });
  await page2.click("#continue-btn");
  await waitList(page2);
  assert(await page2.locator("#readonly-banner").isVisible(), "readonly banner visible in second tab");
  assert(await row(page2, lockRack).locator(".btn-set-ok").isDisabled(), "second tab row disabled");
  assert(await row(page2, lockRack).locator(".tag-input").isDisabled(), "second tab tag input disabled");
  await setStatus(page, lockRack, "ok");
  assertEqual((await row(page2, lockRack).locator(".status-badge").textContent()), "○ 待检", "second tab stays read-only static view");
  await closeContext(context);

  testsRun += 1;
  console.log("[r02] ok");
}

async function createRoundExpectFailure(page) {
  await page.click("#new-round-btn");
  await waitList(page);
  await page.waitForFunction(() => {
    const node = document.querySelector("#save-status");
    return node && node.dataset.state === "failed";
  }, null, { timeout: 8000 });
}

async function testR03(base, tmpDir) {
  console.log("[r03] two isolated browsers, file handover, preview/cancel/confirm, invalid files");
  const profileA = path.join(tmpDir, "r03-a");
  const profileB = path.join(tmpDir, "r03-b");
  const profileC = path.join(tmpDir, "r03-c");
  const initialPath = path.join(tmpDir, "initial.rounds");
  const aHandoverPath = path.join(tmpDir, "a-handover.rounds");
  const bHandoverPath = path.join(tmpDir, "b-handover.rounds");
  const bReviewPath = path.join(tmpDir, "b-review.rounds");
  const wrongDocPath = path.join(tmpDir, "wrong-doc.rounds");
  const corruptPath = path.join(tmpDir, "corrupt.rounds");
  const invalidStatusPath = path.join(tmpDir, "invalid-status.rounds");
  const emptyTitlePath = path.join(tmpDir, "empty-title.rounds");
  fs.writeFileSync(corruptPath, "not a snapshot\n", "utf8");
  for (const name of ["round-initial.rounds", "invalid-status.rounds", "empty-title.rounds"]) {
    assert(fs.existsSync(path.join(SAMPLES_DIR, name)), "sample missing: " + name + " (run tools/make_samples.sh)");
  }

  let { context: ctxA, page: pageA } = await launchProfile(profileA, base);
  await ensureServiceWorker(pageA);
  await createRound(pageA);
  const writerA = await writerOf(pageA);
  const docId = await docOf(pageA);
  const door = writerA + "@1";
  const rack = writerA + "@2";
  const power = writerA + "@3";
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "A initial counts");
  assert((await pageA.locator("#home-view").isHidden()), "A on list after create");
  const initialName = await exportFile(pageA, initialPath);
  assert(initialName.endsWith(".rounds"), "export file extension: " + initialName);
  assert((await pageA.locator("#handover-export-status").textContent()).includes("已导出"), "export status after export");
  assert((await pageA.locator("#handover-save-status").textContent()).includes("已保存到本机"), "save status in handover");
  await shot(pageA, "05-handover-initial.png");

  // Same-document malformed fixtures derived from the public exported snapshot.
  const initialText = fs.readFileSync(initialPath, "utf8");
  assert(/\nend\n$/.test(initialText), "unexpected exported snapshot format");
  const injectCard = (cardId, writer, title, column) =>
    initialText.replace(/\nend\n$/, `\ncard ${cardId}\ntitle 9 0 ${writer} ${title}\ncolumn 9 0 ${writer} ${column}\nend\n`);
  const badStatusText = injectCard("bad@9", "bad", "坏项", "broken");
  assert(badStatusText !== initialText, "could not inject unknown status into initial snapshot");
  fs.writeFileSync(invalidStatusPath, badStatusText, "utf8");
  const badTitleText = injectCard("empty@9", "empty", "", "pending");
  assert(badTitleText !== initialText, "could not inject empty title into initial snapshot");
  fs.writeFileSync(emptyTitlePath, badTitleText, "utf8");

  let { context: ctxB, page: pageB } = await launchProfile(profileB, base);
  await ensureServiceWorker(pageB);
  await upload(pageB, initialPath);
  await waitModal(pageB);
  assertEqual(await pageB.locator("#modal-title").textContent(), "导入交班文件", "fresh import modal title");
  let text = await modalText(pageB);
  assert(text.includes("新增 3 项"), "fresh preview shows 3 new: " + text);
  await shot(pageB, "06-import-preview.png");
  await confirmModal(pageB);
  await waitList(pageB);
  await pageB.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
  await waitSaved(pageB);
  await waitRowsEnabled(pageB);
  const writerB = await writerOf(pageB);
  assert(writerB !== writerA, "B writer differs from A: " + writerB + " vs " + writerA);
  assertEqual(await docOf(pageB), docId, "B keeps document id");
  assertEqual(await row(pageB, rack).locator(".item-title").textContent(), "机柜", "B card id preserved");
  assert((await pageB.locator("#message").textContent()).includes("新身份"), "B import message notes new identity");

  // Offline edits on both isolated profiles, then close/reopen offline.
  await pageA.click('.nav-btn[data-route="list"]');
  await pageA.waitForSelector("#list-view:not([hidden])");
  await ctxA.setOffline(true);
  await ctxB.setOffline(true);
  await renameItem(pageA, rack, "机柜 03");
  await setStatus(pageB, rack, "issue");
  await addTag(pageB, rack, "温度偏高");
  await assertRowState(pageB, rack, { title: "机柜", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageB)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "B counts after offline edit");
  await closeContext(ctxA);
  await closeContext(ctxB);

  ({ context: ctxA, page: pageA } = await launchProfile(profileA, base, { offline: true }));
  ({ context: ctxB, page: pageB } = await launchProfile(profileB, base, { offline: true }));
  await waitReady(pageA);
  await waitReady(pageB);
  await pageA.click("#continue-btn");
  await pageB.click("#continue-btn");
  await waitList(pageA);
  await waitList(pageB);
  await waitRowsEnabled(pageA);
  await waitRowsEnabled(pageB);
  await assertRowState(pageA, rack, { title: "机柜 03", badge: "○ 待检", noTag: "温度偏高" });
  await assertRowState(pageB, rack, { title: "机柜", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "A offline reopen counts");
  assertEqual(JSON.stringify(await countsOf(pageB)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "B offline reopen counts");
  await shot(pageA, "07-offline-reopen-list.png");

  await exportFile(pageA, aHandoverPath);
  await exportFile(pageB, bHandoverPath);

  // Preview + cancel leaves A untouched.
  await upload(pageA, bHandoverPath);
  await waitModal(pageA);
  text = await modalText(pageA);
  assert(text.includes("新增 0 项，变更 1 项"), "A preview B file counts: " + text);
  assert(text.includes("机柜 03"), "A preview shows merged title: " + text);
  assert(text.includes("异常") && text.includes("温度偏高"), "A preview shows merged status/tag: " + text);
  await shot(pageA, "08-import-preview-changed.png");
  await cancelModal(pageA);
  await assertRowState(pageA, rack, { title: "机柜 03", badge: "○ 待检", noTag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "A unchanged after cancel");

  // Confirm merge B -> A.
  await upload(pageA, bHandoverPath);
  await waitModal(pageA);
  await confirmModal(pageA);
  await pageA.click('.nav-btn[data-route="list"]');
  await pageA.waitForFunction(({ cardId }) => {
    const badge = document.querySelector(`#item-list .item[data-id="${cardId}"] .status-badge`);
    const tags = document.querySelector(`#item-list .item[data-id="${cardId}"] .tags`);
    return badge && badge.textContent === "! 异常" && tags && tags.textContent.includes("温度偏高");
  }, { cardId: rack }, { timeout: 8000 });
  await waitSaved(pageA);
  await assertRowState(pageA, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "A counts after merge");
  let allTitlesA = await pageA.locator("#item-list .item .item-title").allTextContents();
  assertEqual(allTitlesA.join("|"), "机柜 03|东门|备用电源", "issue first then pending by id");
  await pageA.click('.nav-btn[data-route="handover"]');
  await pageA.waitForSelector("#handover-view:not([hidden])");
  const handoverIssueText = await pageA.locator("#handover-issues").textContent();
  assert(handoverIssueText.includes("机柜 03") && handoverIssueText.includes("温度偏高") && handoverIssueText.includes("异常"), "handover issue summary");
  assertEqual(await pageA.locator("#handover-pending .summary-item").count(), 2, "handover pending count");
  await shot(pageA, "09-handover-after-first-sync.png");

  // Confirm merge A -> B.
  await upload(pageB, aHandoverPath);
  await waitModal(pageB);
  text = await modalText(pageB);
  assert(text.includes("新增 0 项，变更 1 项"), "B preview A file counts: " + text);
  await confirmModal(pageB);
  await pageB.click('.nav-btn[data-route="list"]');
  await pageB.waitForFunction(({ cardId }) => {
    const title = document.querySelector(`#item-list .item[data-id="${cardId}"] .item-title`);
    return title && title.textContent === "机柜 03";
  }, { cardId: rack }, { timeout: 8000 });
  await waitSaved(pageB);
  await assertRowState(pageB, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageB)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "B counts after merge");

  // Duplicate import does not duplicate counts or fields.
  await upload(pageA, bHandoverPath);
  await waitModal(pageA);
  text = await modalText(pageA);
  assert(text.includes("新增 0 项，变更 0 项"), "duplicate import preview zero changes: " + text);
  await confirmModal(pageA);
  await pageA.click('.nav-btn[data-route="list"]');
  await pageA.waitForFunction(() => {
    const node = document.querySelector("#save-status");
    return node && node.dataset.state === "saved";
  }, null, { timeout: 8000 });
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "A counts after duplicate import");
  assertEqual(await pageA.locator("#item-list .item").count(), 3, "A no duplicate rows");

  // Successor reviews abnormal -> normal on B; export status becomes stale until re-export.
  await setStatus(pageB, rack, "ok");
  await assertRowState(pageB, rack, { title: "机柜 03", badge: "✓ 正常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageB)), JSON.stringify({ total: 3, checked: 1, issues: 0, pending: 2 }), "B counts after review");
  await pageB.click('.nav-btn[data-route="handover"]');
  await pageB.waitForSelector("#handover-view:not([hidden])");
  const staleExportText = await pageB.locator("#handover-export-status").textContent();
  assert(staleExportText.includes("之后有修改"), "export status stale after review edit: " + staleExportText);
  assertEqual(await pageB.locator("#handover-issues .summary-item").count(), 0, "no handover issues after review");
  assert(await pageB.locator("#handover-issues-empty").isVisible(), "empty issues message");
  await shot(pageB, "10-handover-review-ok.png");
  await exportFile(pageB, bReviewPath);

  await upload(pageA, bReviewPath);
  await waitModal(pageA);
  text = await modalText(pageA);
  assert(text.includes("新增 0 项，变更 1 项"), "A preview review file counts: " + text);
  await confirmModal(pageA);
  await pageA.click('.nav-btn[data-route="list"]');
  await pageA.waitForFunction(({ cardId }) => {
    const badge = document.querySelector(`#item-list .item[data-id="${cardId}"] .status-badge`);
    const title = document.querySelector(`#item-list .item[data-id="${cardId}"] .item-title`);
    return badge && badge.textContent === "✓ 正常" && title && title.textContent === "机柜 03";
  }, { cardId: rack }, { timeout: 8000 });
  await waitSaved(pageA);
  await assertRowState(pageA, rack, { title: "机柜 03", badge: "✓ 正常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 1, issues: 0, pending: 2 }), "A counts after review merge");
  await shot(pageA, "11-list-review-ok.png");

  // Duplicate review file and stale pre-review file cannot undo review.
  await upload(pageA, bReviewPath);
  await waitModal(pageA);
  text = await modalText(pageA);
  assert(text.includes("新增 0 项，变更 0 项"), "duplicate review preview zero changes: " + text);
  await confirmModal(pageA);
  await upload(pageA, bHandoverPath);
  await waitModal(pageA);
  text = await modalText(pageA);
  assert(text.includes("新增 0 项，变更 0 项"), "stale file preview zero changes: " + text);
  await confirmModal(pageA);
  await pageA.click('.nav-btn[data-route="list"]');
  await pageA.waitForFunction(() => {
    const node = document.querySelector("#save-status");
    return node && node.dataset.state === "saved";
  }, null, { timeout: 8000 });
  await assertRowState(pageA, rack, { title: "机柜 03", badge: "✓ 正常", tag: "温度偏高" });
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 1, issues: 0, pending: 2 }), "A counts after stale import");

  // Wrong document rejection.
  let { context: ctxC, page: pageC } = await launchProfile(profileC, base);
  await createRound(pageC);
  await exportFile(pageC, wrongDocPath);
  await closeContext(ctxC);
  await upload(pageA, wrongDocPath);
  await pageA.waitForSelector('#message[data-kind="error"]:not([hidden])', { timeout: 8000 });
  let errorText = (await pageA.locator("#message").textContent()) || "";
  assert(errorText.includes("另一张巡检单"), "wrong document error: " + errorText);
  assert(await pageA.locator("#modal").isHidden(), "wrong document rejected without preview modal");
  assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 1, issues: 0, pending: 2 }), "A unchanged after wrong doc");

  // Corrupt, unknown-status and empty-title files rejected without changing local record.
  for (const [file, label, expected] of [
    [corruptPath, "corrupt", "损坏"],
    [invalidStatusPath, "invalid-status", "状态只能"],
    [emptyTitlePath, "empty-title", "名称不能为空"],
  ]) {
    assert(fs.existsSync(file), "fixture missing: " + file + " (run tools/make_samples.sh)");
    console.log("[r03] invalid file:", label);
    await pageA.click('.nav-btn[data-route="home"]');
    await upload(pageA, file);
    try {
      await pageA.waitForFunction((needle) => {
        const node = document.querySelector("#message");
        return node && !node.hidden && node.textContent.includes(needle);
      }, expected, { timeout: 8000 });
    } catch (error) {
      const debugMessage = await pageA.locator("#message").evaluate((node) => ({
        hidden: node.hidden,
        text: node.textContent,
        kind: node.dataset.kind || "",
      }));
      const debugModal = await pageA.locator("#modal").evaluate((node) => !node.hidden);
      console.log("[r03] debug", label, JSON.stringify(debugMessage), "modalOpen=" + debugModal);
      throw error;
    }
    errorText = (await pageA.locator("#message").textContent()) || "";
    assert(errorText.includes(expected), "error message for " + label + ": " + errorText);
    assert(await pageA.locator("#modal").isHidden(), label + " rejected without modal");
    await pageA.click('.nav-btn[data-route="list"]');
    await pageA.waitForSelector("#list-view:not([hidden])");
    assertEqual(JSON.stringify(await countsOf(pageA)), JSON.stringify({ total: 3, checked: 1, issues: 0, pending: 2 }), "A counts unchanged after " + label);
    await assertRowState(pageA, rack, { title: "机柜 03", badge: "✓ 正常", tag: "温度偏高" });
  }

  await pageA.click('.nav-btn[data-route="handover"]');
  await pageA.waitForSelector("#handover-view:not([hidden])");
  await shot(pageA, "12-handover-final.png");

  await closeContext(ctxA);
  await closeContext(ctxB);
  testsRun += 1;
  console.log("[r03] ok");
}

async function testH01(base, tmpDir) {
  console.log("[h01] concurrent record writes, stale tabs, no Web Locks, import/new, retry, restart");

  // 1. Two blank tabs in the same fresh profile: only the holder of the record
  // scope lock may write; both tabs cannot create different records.
  console.log("[h01] case 1: two blank tabs sharing one record lock");
  const profile1 = path.join(tmpDir, "h01-blank-lock");
  let { context: ctx1, page: pageA } = await launchProfile(profile1, base);
  await ensureServiceWorker(pageA);
  const pageB = await ctx1.newPage();
  await pageB.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(pageB);
  await createRound(pageA);
  const docA = await docOf(pageA);
  if (await pageB.locator("#new-round-btn").isEnabled()) {
    await pageB.click("#new-round-btn");
    await pageB.waitForFunction(() => {
      const banner = document.querySelector("#readonly-banner");
      const status = document.querySelector("#save-status");
      return (banner && !banner.hidden) ||
        (status && (status.dataset.state === "saved" || status.dataset.state === "failed"));
    }, null, { timeout: 8000 });
  }
  let stored = await storedSummary(pageA);
  assert(stored && stored.doc === docA, "concurrent blank create must not overwrite stored doc");
  assert(await pageB.locator("#new-round-btn").isDisabled(), "second blank tab cannot keep writing after A create");
  await closeContext(ctx1);
  ({ context: ctx1, page: pageA } = await launchProfile(profile1, base));
  await waitReady(pageA);
  await pageA.click("#continue-btn");
  await waitList(pageA);
  await waitRowsEnabled(pageA);
  assertEqual(await docOf(pageA), docA, "restart keeps concurrent blank tab A doc");
  assertEqual(await pageA.locator("#item-list .item").count(), 3, "restart keeps 3 items");
  await closeContext(ctx1);

  // 2. Without Web Locks, two blank tabs both start writable. The second create
  // must fail as stale instead of overwriting the first stored record.
  console.log("[h01] case 2: concurrent blank create without Web Locks");
  const profile2 = path.join(tmpDir, "h01-blank-nolocks");
  let { context: ctx2, page: noLockA } = await launchProfile(profile2, base, { noWebLocks: true });
  assert(await noLockA.evaluate(() => navigator.locks === undefined), "noWebLocks init script active");
  const noLockB = await ctx2.newPage();
  await noLockB.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(noLockB);
  assert(await noLockB.evaluate(() => navigator.locks === undefined), "noWebLocks applies to second tab");
  await createRound(noLockA);
  const doc2 = await docOf(noLockA);
  await noLockB.click("#new-round-btn");
  await waitConflictOrReadonly(noLockB);
  stored = await storedSummary(noLockA);
  assert(stored && stored.doc === doc2, "stale concurrent create does not overwrite stored doc");
  await closeContext(ctx2);
  ({ context: ctx2, page: noLockA } = await launchProfile(profile2, base));
  await waitReady(noLockA);
  await noLockA.click("#continue-btn");
  await waitList(noLockA);
  await waitRowsEnabled(noLockA);
  assertEqual(await docOf(noLockA), doc2, "restart after stale create keeps first doc");
  await closeContext(ctx2);

  // 3. Old tab stale write: B loaded revision 1, A saves revision 2, then B
  // tries to edit. B must not overwrite A; after restart A's edit remains.
  console.log("[h01] case 3: old tab stale write without Web Locks");
  const profile3 = path.join(tmpDir, "h01-stale-nolocks");
  let { context: ctx3, page: staleA } = await launchProfile(profile3, base, { noWebLocks: true });
  await createRound(staleA);
  const doc3 = await docOf(staleA);
  const writer3 = await writerOf(staleA);
  const rack3 = writer3 + "@2";
  const staleB = await ctx3.newPage();
  await staleB.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(staleB);
  await staleB.click("#continue-btn");
  await waitList(staleB);
  await waitRowsEnabled(staleB);
  await renameItem(staleA, rack3, "机柜 03");
  const staleRow = row(staleB, rack3);
  await staleRow.locator(".btn-rename").click();
  await staleRow.locator(".rename-input").fill("机柜 04");
  await staleRow.locator(".btn-rename-save").click();
  await waitConflictOrReadonly(staleB);
  stored = await storedSummary(staleA);
  assert(stored && stored.doc === doc3, "stale tab keeps stored document id");
  assert(stored.text.includes("机柜 03"), "stale tab did not overwrite newer title");
  assert(!stored.text.includes("机柜 04"), "stale title absent from storage");
  await closeContext(ctx3);
  ({ context: ctx3, page: staleA } = await launchProfile(profile3, base));
  await waitReady(staleA);
  await staleA.click("#continue-btn");
  await waitList(staleA);
  await waitRowsEnabled(staleA);
  await assertRowState(staleA, rack3, { title: "机柜 03", badge: "○ 待检" });
  await closeContext(ctx3);

  // 4. Import in A and new-round in B from two blank tabs without Web Locks:
  // whichever commits second must fail instead of replacing the other record.
  console.log("[h01] case 4: import and new-round race without Web Locks");
  const profile4 = path.join(tmpDir, "h01-import-new");
  const initialSample = path.join(SAMPLES_DIR, "round-initial.rounds");
  assert(fs.existsSync(initialSample), "sample missing: round-initial.rounds");
  let { context: ctx4, page: raceA } = await launchProfile(profile4, base, { noWebLocks: true });
  const raceB = await ctx4.newPage();
  await raceB.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(raceB);
  await upload(raceA, initialSample);
  await waitModal(raceA);
  await createRound(raceB);
  const docB = await docOf(raceB);
  await confirmModal(raceA);
  await waitConflictOrReadonly(raceA);
  stored = await storedSummary(raceA);
  assert(stored && stored.doc === docB, "stale import does not overwrite concurrent new round");
  await closeContext(ctx4);
  ({ context: ctx4, page: raceA } = await launchProfile(profile4, base));
  await waitReady(raceA);
  await raceA.click("#continue-btn");
  await waitList(raceA);
  await waitRowsEnabled(raceA);
  assertEqual(await docOf(raceA), docB, "restart keeps concurrent new round document");
  await closeContext(ctx4);

  // 5. Simulated storage failure still leaves the retry path usable and the
  // record survives a browser restart only after a successful retry.
  console.log("[h01] case 5: storage failure and retry");
  const profile5 = path.join(tmpDir, "h01-retry");
  let { context: ctx5, page: retryPage } = await launchProfile(profile5, base + "?failstorage=1");
  await createRoundExpectFailure(retryPage);
  assert((await storedSummary(retryPage)) === null, "failed write leaves no stored record");
  await retryPage.click("#retry-save");
  await waitSaved(retryPage);
  const retryDoc = await docOf(retryPage);
  await closeContext(ctx5);
  ({ context: ctx5, page: retryPage } = await launchProfile(profile5, base));
  await waitReady(retryPage);
  await retryPage.click("#continue-btn");
  await waitList(retryPage);
  await waitRowsEnabled(retryPage);
  assertEqual(await docOf(retryPage), retryDoc, "retry persisted doc after restart");
  assertEqual(await retryPage.locator("#item-list .item").count(), 3, "retry persisted 3 items after restart");
  await closeContext(ctx5);

  testsRun += 1;
  console.log("[h01] ok");
}

async function testH02(base, tmpDir) {
  console.log("[h02] extra concurrency and failure regressions");

  // Rapid edits before the previous write completes must serialize instead of
  // conflicting with this same tab's own revision chain.
  console.log("[h02] case 1: rapid sequential edits in one tab");
  const profile1 = path.join(tmpDir, "h02-rapid");
  let { context: ctx1, page: rapid } = await launchProfile(profile1, base);
  await createRound(rapid);
  const rapidWriter = await writerOf(rapid);
  const rapidRack = rapidWriter + "@2";
  const rapidRow = row(rapid, rapidRack);
  await rapidRow.locator(".btn-set-issue").click();
  await rapidRow.locator(".tag-input").fill("温度偏高");
  await rapidRow.locator(".btn-add-tag").click();
  await rapidRow.locator(".btn-rename").click();
  await rapidRow.locator(".rename-input").fill("机柜 03");
  await rapidRow.locator(".btn-rename-save").click();
  await rapid.waitForFunction(({ cardId }) => {
    const node = document.querySelector(`#item-list .item[data-id="${cardId}"]`);
    if (!node) return false;
    const badge = node.querySelector(".status-badge");
    const tags = node.querySelector(".tags");
    const title = node.querySelector(".item-title");
    return badge && badge.textContent === "! 异常" && title && title.textContent === "机柜 03" &&
      tags && tags.textContent.includes("温度偏高") &&
      document.querySelector("#save-status").dataset.state === "saved";
  }, { cardId: rapidRack }, { timeout: 8000 });
  const rapidDoc = await docOf(rapid);
  let stored = await storedSummary(rapid);
  assert(stored && stored.text.includes("机柜 03") && stored.text.includes("温度偏高"), "rapid saves persisted");
  await closeContext(ctx1);
  ({ context: ctx1, page: rapid } = await launchProfile(profile1, base));
  await waitReady(rapid);
  await rapid.click("#continue-btn");
  await waitList(rapid);
  await waitRowsEnabled(rapid);
  assertEqual(await docOf(rapid), rapidDoc, "rapid doc after restart");
  await assertRowState(rapid, rapidRack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
  await closeContext(ctx1);

  // Two injected storage failures: both must stay unsaved, then the third
  // retry succeeds and survives restart.
  console.log("[h02] case 2: repeated storage failure then retry");
  const profile2 = path.join(tmpDir, "h02-failtwice");
  let { context: ctx2, page: failPage } = await launchProfile(profile2, base + "?failstorage=2");
  await createRoundExpectFailure(failPage);
  await failPage.evaluate(() => {
    window.__saveStates = [document.querySelector("#save-status").dataset.state];
    const node = document.querySelector("#save-status");
    new MutationObserver(() => { window.__saveStates.push(node.dataset.state); })
      .observe(node, { attributes: true, attributeFilter: ["data-state"] });
  });
  await failPage.click("#retry-save");
  await failPage.waitForFunction(() => {
    return window.__saveStates.includes("saving") &&
      document.querySelector("#save-status").dataset.state === "failed";
  }, null, { timeout: 8000 });
  assert((await storedSummary(failPage)) === null, "second failed write leaves no stored record");
  await failPage.click("#retry-save");
  await waitSaved(failPage);
  const failDoc = await docOf(failPage);
  await closeContext(ctx2);
  ({ context: ctx2, page: failPage } = await launchProfile(profile2, base));
  await waitReady(failPage);
  await failPage.click("#continue-btn");
  await waitList(failPage);
  await waitRowsEnabled(failPage);
  assertEqual(await docOf(failPage), failDoc, "third attempt persisted after two failures");
  await closeContext(ctx2);

  // Reverse import/new race: import commits first, then an old blank tab
  // creating a new round must be rejected and the imported record retained.
  console.log("[h02] case 3: import first then stale new round");
  const profile3 = path.join(tmpDir, "h02-import-first");
  const initialSample = path.join(SAMPLES_DIR, "round-initial.rounds");
  let { context: ctx3, page: importA } = await launchProfile(profile3, base, { noWebLocks: true });
  const newB = await ctx3.newPage();
  await newB.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(newB);
  await upload(importA, initialSample);
  await waitModal(importA);
  await confirmModal(importA);
  await waitList(importA);
  await waitSaved(importA);
  const importedDoc = await docOf(importA);
  await newB.click("#new-round-btn");
  await waitConflictOrReadonly(newB);
  stored = await storedSummary(importA);
  assert(stored && stored.doc === importedDoc, "stale new round does not overwrite imported record");
  await closeContext(ctx3);
  ({ context: ctx3, page: importA } = await launchProfile(profile3, base));
  await waitReady(importA);
  await importA.click("#continue-btn");
  await waitList(importA);
  await waitRowsEnabled(importA);
  assertEqual(await docOf(importA), importedDoc, "restart keeps imported record after stale new");
  await closeContext(ctx3);

  // Closing the record-lock holder releases the scope; a surviving tab can
  // refresh, acquire it, view the saved record and write again.
  console.log("[h02] case 4: lock release and tab recovery");
  const profile4 = path.join(tmpDir, "h02-lock-release");
  let { context: ctx4, page: holder } = await launchProfile(profile4, base);
  await createRound(holder);
  const heldDoc = await docOf(holder);
  const holderWriter = await writerOf(holder);
  const holderRack = holderWriter + "@2";
  const waiter = await ctx4.newPage();
  await waiter.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(waiter);
  await waiter.waitForFunction(() => {
    const banner = document.querySelector("#readonly-banner");
    return banner && !banner.hidden;
  }, null, { timeout: 8000 });
  await holder.close();
  await waiter.reload({ waitUntil: "domcontentloaded" });
  await waitReady(waiter);
  assert(await waiter.locator("#readonly-banner").isHidden(), "reloaded waiter acquires released lock");
  await waiter.click("#continue-btn");
  await waitList(waiter);
  await waitRowsEnabled(waiter);
  assertEqual(await docOf(waiter), heldDoc, "waiter loads record saved by closed holder");
  await setStatus(waiter, holderRack, "ok");
  await closeContext(ctx4);
  ({ context: ctx4, page: holder } = await launchProfile(profile4, base));
  await waitReady(holder);
  await holder.click("#continue-btn");
  await waitList(holder);
  await waitRowsEnabled(holder);
  await assertRowState(holder, holderRack, { title: "机柜", badge: "✓ 正常" });
  await closeContext(ctx4);

  testsRun += 1;
  console.log("[h02] ok");
}

const LEGACY_SW_V2 = `const CACHE_NAME = "moonbit-rounds-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./app.css",
  "./host.js",
  "./rounds_core.js",
  "./icon.svg",
  "./manifest.webmanifest",
];
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).catch(() => new Response("offline", { status: 503, statusText: "Offline" }));
    })
  );
});
`;

async function testH06(base, tmpDir) {
  console.log("[h06] service worker cache isolation, upgrade and offline old-page reload");
  const swSource = fs.readFileSync(path.join(WEB_DIR, "sw.js"), "utf8");
  const match = swSource.match(/CACHE_NAME\s*=\s*"([^"]+)"/);
  assert(match, "web/sw.js must declare CACHE_NAME");
  const currentCache = match[1];
  const seedUrl = new URL("/__h06_seed", base).href;

  // 1. Pre-existing caches from another app and from unrelated names must
  // survive activation; only 巡记's own old versioned cache is removed.
  console.log("[h06] case 1: activation preserves foreign caches and removes only owned history");
  swOverride = null;
  const profile1 = path.join(tmpDir, "h06-cleanup");
  let { context: ctx1, page: seedPage } = await launchProfile(profile1, seedUrl);
  await seedPage.evaluate(async () => {
    const other = await caches.open("other-app-cache");
    await other.put("/foreign-marker", new Response("other-app-data"));
    const unrelated = await caches.open("moonbit-rounds-unrelated");
    await unrelated.put("/unrelated-marker", new Response("unrelated-data"));
    const old = await caches.open("moonbit-rounds-v1");
    await old.put("/stale-marker", new Response("stale-data"));
  });
  await seedPage.goto(base, { waitUntil: "domcontentloaded" });
  await waitReady(seedPage);
  await ensureServiceWorker(seedPage);
  const keys1 = await seedPage.evaluate(() => caches.keys());
  assert(keys1.includes("other-app-cache"), "foreign app cache preserved: " + keys1.join(","));
  assert(keys1.includes("moonbit-rounds-unrelated"), "unrelated prefix cache preserved: " + keys1.join(","));
  assert(!keys1.includes("moonbit-rounds-v1"), "owned old cache removed: " + keys1.join(","));
  assert(keys1.includes(currentCache), "current owned cache present: " + currentCache + " in " + keys1.join(","));
  await closeContext(ctx1);

  // 2. A response cached by another same-origin app must never be served by
  // 巡记's fetch handler; reads are limited to its own cache.
  console.log("[h06] case 2: reads stay within the app cache");
  swOverride = null;
  const profile2 = path.join(tmpDir, "h06-isolation");
  let { context: ctx2, page: appPage } = await launchProfile(profile2, base);
  await waitReady(appPage);
  await ensureServiceWorker(appPage);
  const trap = await appPage.evaluate(async () => {
    const url = new URL("/__h06_trap", location.href).href;
    const foreign = await caches.open("other-app-cache");
    await foreign.put(url, new Response("from-foreign-cache", { headers: { "Content-Type": "text/plain" } }));
    const response = await fetch("/__h06_trap", { cache: "no-store" });
    const text = await response.text();
    return { text, foreignHas: !!(await foreign.match(url)) };
  });
  assertEqual(trap.text, "from-network", "fetch ignores other app cache");
  assert(trap.foreignHas, "foreign cache entry remains intact");
  await closeContext(ctx2);

  // 3. Upgrade from the previous v2 service worker to the current one while a
  //    page is open.  R06-A: the new version installs and waits — the open
  //    page keeps its v2 worker and cache, and another app's cache stays.
  //    When the last page on v2 is closed the new version takes over, the
  //    old owned cache is replaced, and a page opened then — offline — still
  //    has the document.
  console.log("[h06] case 3: version upgrade waits for the old page, then serves the next page offline");
  const profile3 = path.join(tmpDir, "h06-upgrade");
  swOverride = LEGACY_SW_V2;
  let ctx3;
  try {
    let { context, page } = await launchProfile(profile3, base);
    ctx3 = context;
    await waitReady(page);
    await ensureServiceWorker(page);
    await createRound(page);
    const doc = await docOf(page);
    await page.evaluate(async () => {
      const foreign = await caches.open("other-app-cache");
      await foreign.put("/foreign-marker", new Response("other-app-data"));
    });
    swOverride = null;
    const installing = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg) return false;
      const found = new Promise((resolve) => {
        const timer = setTimeout(() => resolve(false), 10000);
        reg.addEventListener("updatefound", () => {
          clearTimeout(timer);
          resolve(true);
        }, { once: true });
      });
      await reg.update();
      return await found;
    });
    assert(installing, "the browser found the new service worker version");
    await waitWaitingInstalled(page);
    const whileOpen = await page.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      return {
        active: reg.active && reg.active.state,
        waiting: reg.waiting && reg.waiting.state,
        controlled: !!navigator.serviceWorker.controller,
        controlledByActive: !!navigator.serviceWorker.controller &&
          navigator.serviceWorker.controller === reg.active,
        keys: await caches.keys(),
      };
    });
    assertEqual(whileOpen.active, "activated", "the v2 worker is still the active one");
    assertEqual(whileOpen.waiting, "installed", "the new worker is installed and waits");
    assert(whileOpen.controlledByActive, "the open page is still controlled by the v2 worker");
    assert(whileOpen.keys.includes("moonbit-rounds-v2"), "the cache in use is still there: " + whileOpen.keys.join(","));
    assert(whileOpen.keys.includes(currentCache), "the new cache is written next to it: " + whileOpen.keys.join(","));
    assert(whileOpen.keys.includes("other-app-cache"), "foreign cache preserved while the update waits: " + whileOpen.keys.join(","));
    // The page is closed — the last one on v2 — with the browser offline.
    // The new version takes over and serves the page opened next.
    await context.setOffline(true);
    await page.close();
    await waitTakeover(context, currentCache, 10000);
    page = await context.newPage();
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await waitReady(page);
    await waitOfflineState(page, "ready");
    const keys3 = await page.evaluate(() => caches.keys());
    assert(keys3.includes("other-app-cache"), "foreign cache preserved after upgrade: " + keys3.join(","));
    assert(!keys3.includes("moonbit-rounds-v2") || currentCache === "moonbit-rounds-v2",
      "old owned v2 cache removed after upgrade: " + keys3.join(","));
    assert(keys3.includes(currentCache), "new versioned cache present: " + currentCache);
    const serving = await controllerStatusOf(page);
    assertEqual(serving && serving.version, currentCache.replace("moonbit-rounds-v", ""),
      "the page opened after the takeover is served by the new version");
    const openedStatus = await statusOf(page);
    assert(!openedStatus.note.includes("新版本"), "no pending-version note once the new version took over: " + openedStatus.note);
    await page.click("#continue-btn");
    await waitList(page);
    await waitRowsEnabled(page);
    assertEqual(await docOf(page), doc, "the document is there after the upgrade, offline");
    assertEqual(await page.locator("#item-list .item").count(), 3, "the items are there after the upgrade, offline");
    await closeContext(ctx3);
  } finally {
    swOverride = null;
    if (ctx3) {
      try { await ctx3.close(); } catch (e) {}
    }
  }

  testsRun += 1;
  console.log("[h06] ok");
}

async function statusOf(page) {
  return await page.evaluate(() => {
    const note = document.querySelector("#offline-note");
    return {
      ready: document.body.dataset.offlineReady,
      network: document.querySelector("#chip-network").dataset.state,
      networkText: document.querySelector("#network-value").textContent,
      offlineText: document.querySelector("#offline-value").textContent,
      note: note.hidden ? "" : note.textContent,
      retryVisible: !document.querySelector("#offline-retry").hidden,
      guideVisible: !document.querySelector("#first-run-guide").hidden,
      saveText: document.querySelector("#home-save-status").textContent,
      exportText: document.querySelector("#home-export-status").textContent,
    };
  });
}

async function waitOfflineState(page, state, timeout) {
  await page.waitForFunction((wanted) => document.body.dataset.offlineReady === wanted,
    state, { timeout: timeout || 20000 });
}

async function reopenReady(page) {
  await page.reload({ waitUntil: "domcontentloaded" });
  await waitReady(page);
}

async function itemIds(page) {
  return await page.evaluate(() =>
    Array.from(document.querySelectorAll("#item-list .item")).map((node) => node.dataset.id));
}

async function goHome(page) {
  await page.click('.nav-btn[data-route="home"]');
  await page.waitForSelector("#home-view:not([hidden])");
}

// R06: first-run experience and offline readiness.  Every state the page
// shows is checked against what the service worker really did: the cache
// keys, a worker that could not install, and a delayed network.
async function testR06(base, tmpDir) {
  console.log("[r06] first-run guide, real offline readiness, network vs offline, save vs export, failure recovery");
  const swSource = fs.readFileSync(path.join(WEB_DIR, "sw.js"), "utf8");
  const match = swSource.match(/CACHE_NAME\s*=\s*"([^"]+)"/);
  assert(match, "web/sw.js must declare CACHE_NAME");
  const currentCache = match[1];
  const currentVersion = currentCache.replace("moonbit-rounds-v", "");
  const origin = new URL(base).origin;
  const foreignRequests = [];

  // 1. A first-time visitor sees how to start, and the offline state is the
  //    worker's answer, not an assumption.
  console.log("[r06] case 1: first load shows the guide and the real offline state");
  const profile1 = path.join(tmpDir, "r06-first");
  const first = await launchProfile(profile1, base);
  const { context, page } = first;
  context.on("request", (req) => {
    if (!req.url().startsWith(origin)) foreignRequests.push(req.url());
  });
  await waitReady(page);
  let state = await statusOf(page);
  assert(state.guideVisible, "guide visible on the first visit");
  const guideText = await page.locator("#first-run-guide").textContent();
  for (const needle of ["新建巡检", "断网", "已就绪", "交班", "模拟数据", "明文"]) {
    assert(guideText.includes(needle), "guide mentions " + needle);
  }
  assert(await page.locator("#new-round-btn").isVisible(), "guide does not cover the actions");
  assertEqual(await page.locator("#feedback-link").getAttribute("href"),
    "https://github.com/kkkkikun/moonbit-crdt/issues/46", "feedback link points at issue 46");
  const notes = await page.locator(".home-notes").textContent();
  assert(notes.includes("模拟数据") && notes.includes("明文") && notes.includes("真实巡检数据"),
    "home notes: simulated data, plaintext files, no real data in feedback");
  assert(state.ready === "preparing" || state.ready === "ready", "offline state right after load: " + state.ready);
  assertEqual(state.networkText, "联网", "network chip online");
  await waitOfflineState(page, "ready");
  state = await statusOf(page);
  assert(state.offlineText.includes("已就绪") && state.offlineText.includes("v" + currentVersion),
    "offline ready text names the cache version: " + state.offlineText);
  assertEqual(state.note, "", "no warning once ready and online");
  assert(!state.retryVisible, "no retry button when ready");
  const cacheKeys = await page.evaluate(() => caches.keys());
  assert(cacheKeys.includes(currentCache), "current cache present: " + cacheKeys.join(","));
  await shot(page, "13-first-run-ready.png");
  await page.click("#guide-dismiss");
  await page.waitForSelector("#first-run-guide", { state: "hidden" });
  await reopenReady(page);
  await waitOfflineState(page, "ready");
  assert(await page.locator("#first-run-guide").isHidden(), "guide stays dismissed after reload");
  assertEqual(foreignRequests.length, 0, "no request leaves the origin: " + foreignRequests.join(","));
  // The foot of the home page: the notes on simulated data and plaintext
  // files, and the feedback entry.
  await page.locator("#feedback-link").scrollIntoViewIfNeeded();
  await shot(page, "20-home-feedback.png");
  // 2. Saved on this device and exported as a file are two different facts,
  //    shown side by side on the home page.
  console.log("[r06] case 2: local save and file export are two different facts");
  await createRound(page);
  const ids = await itemIds(page);
  await setStatus(page, ids[0], "issue");
  await goHome(page);
  state = await statusOf(page);
  assert(state.saveText.includes("已保存到本机"), "home shows saved locally: " + state.saveText);
  assert(state.exportText.includes("尚未导出"), "home shows nothing exported: " + state.exportText);
  assert(await page.locator("#first-run-guide").isHidden(), "guide hidden once a document exists");
  await exportFile(page, path.join(tmpDir, "r06-export.rounds"));
  await goHome(page);
  state = await statusOf(page);
  assert(state.exportText.includes("已导出") && !state.exportText.includes("尚未"),
    "home shows the export: " + state.exportText);
  await page.click("#continue-btn");
  await waitList(page);
  await setStatus(page, ids[1], "ok");
  await goHome(page);
  state = await statusOf(page);
  assert(state.exportText.includes("之后有修改，需重新导出"),
    "a change after the export asks for a new one: " + state.exportText);
  await shot(page, "17-save-vs-export.png");

  // 3. The network goes away while the offline copy is ready: two chips say
  //    two different things, and the work continues — after a reload and
  //    after the browser was closed and reopened.
  console.log("[r06] case 3: network offline while offline resources are ready");
  await context.setOffline(true);
  await page.waitForFunction(() =>
    document.querySelector("#chip-network").dataset.state === "offline", null, { timeout: 8000 });
  state = await statusOf(page);
  assertEqual(state.networkText, "离线", "network chip offline");
  assert(state.ready === "ready" && state.offlineText.includes("已就绪"),
    "offline readiness is a separate fact and stays ready: " + state.offlineText);
  assert(state.note.includes("当前离线") && state.note.includes("已就绪"),
    "note says offline but usable: " + state.note);
  await reopenReady(page);
  await waitOfflineState(page, "ready");
  await page.click("#continue-btn");
  await waitList(page);
  await waitRowsEnabled(page);
  await setStatus(page, ids[2], "ok");
  await goHome(page);
  const summary = await page.locator("#home-summary").textContent();
  assert(summary.includes("已检 3/3") && summary.includes("异常 1"), "edits saved offline, counts right: " + summary);
  await shot(page, "14-offline-ready.png");
  await closeContext(context);
  const reopened = await launchProfile(profile1, base, { offline: true });
  await waitOfflineState(reopened.page, "ready");
  assert(await reopened.page.locator("#first-run-guide").isHidden(), "no guide for a returning user");
  await reopened.page.click("#continue-btn");
  await waitList(reopened.page);
  assertEqual(await reopened.page.locator("#count-checked").textContent(), "3", "record restored while offline");
  await reopened.context.setOffline(false);
  await reopened.page.waitForFunction(() =>
    document.querySelector("#chip-network").dataset.state === "online", null, { timeout: 8000 });
  await goHome(reopened.page);
  await shot(reopened.page, "15-returning-user-record.png");
  await closeContext(reopened.context);

  // 4. A weak network: the state stays "preparing" for as long as the cache
  //    is really being written — never a guessed or simulated progress.
  console.log("[r06] case 4: slow network keeps preparing until the cache is written");
  assetDelayMs = 2500;
  const slow = await launchProfile(path.join(tmpDir, "r06-slow"), base);
  try {
    await waitReady(slow.page);
    state = await statusOf(slow.page);
    assertEqual(state.ready, "preparing", "slow network: still preparing right after the page is usable");
    assert(state.offlineText.includes("准备中") && state.note.includes("尚未就绪"),
      "preparing is said in words: " + state.offlineText + " / " + state.note);
    assert(!state.retryVisible, "no retry while preparing");
    await shot(slow.page, "18-offline-preparing.png");
    await waitOfflineState(slow.page, "ready", 30000);
    state = await statusOf(slow.page);
    assert(state.offlineText.includes("已就绪") && state.note === "", "ready once the cache is complete");
  } finally {
    assetDelayMs = 0;
    await closeContext(slow.context);
  }

  // 5. One asset fails to download: the install fails, the page says so with
  //    the reason and a retry entry, keeps working online, and the retry
  //    brings the state to ready.
  console.log("[r06] case 5: a failed cache write is reported and can be retried");
  assetFailures.add("/icon.svg");
  const failing = await launchProfile(path.join(tmpDir, "r06-fail"), base);
  try {
    await waitReady(failing.page);
    await waitOfflineState(failing.page, "failed");
    state = await statusOf(failing.page);
    assertEqual(state.offlineText, "失败", "offline failed");
    assert(state.note.includes("离线资源准备失败") && state.note.includes("断网后将无法打开"),
      "failure note: " + state.note);
    assert(state.retryVisible, "retry entry visible");
    assertEqual(state.networkText, "联网", "still online: being online is not being offline-ready");
    await shot(failing.page, "16-offline-failed.png");
    await createRound(failing.page);
    const failedIds = await itemIds(failing.page);
    assertEqual(failedIds.length, 3, "the app keeps working online");
    assetFailures.delete("/icon.svg");
    await goHome(failing.page);
    await failing.page.click("#offline-retry");
    await waitOfflineState(failing.page, "ready");
    state = await statusOf(failing.page);
    assert(state.offlineText.includes("已就绪") && !state.retryVisible && state.note === "",
      "retry brings the state to ready: " + state.offlineText);
    await failing.context.setOffline(true);
    await reopenReady(failing.page);
    await waitOfflineState(failing.page, "ready");
    await failing.page.click("#continue-btn");
    await waitList(failing.page);
    assertEqual((await itemIds(failing.page)).length, 3, "offline reload works after the retry");
  } finally {
    assetFailures.delete("/icon.svg");
    await closeContext(failing.context);
  }

  // 6. A new worker version: it installs next to the running one and waits
  //    for the pages on the old version to close (R06-A).  The open page
  //    keeps the worker in control, is not reloaded, and names the version
  //    waiting; a reopened page runs on the new version, the old cache is
  //    gone, and an offline reload works on it.  (The full lifecycle with
  //    two tabs is `--only r06a`.)
  console.log("[r06] case 6: service worker update");
  const nextVersion = String(Number(currentVersion) + 1);
  const nextCache = "moonbit-rounds-v" + nextVersion;
  const profile6 = path.join(tmpDir, "r06-update");
  const updater = await launchProfile(profile6, base);
  try {
    await waitOfflineState(updater.page, "ready");
    assert((await statusOf(updater.page)).offlineText.includes("v" + currentVersion), "version before the update");
    swOverride = swSource.replace(currentCache, nextCache);
    await reopenReady(updater.page);
    await watchPage(updater.page, "kept");
    await updater.page.waitForFunction((version) =>
      (document.querySelector("#offline-note").textContent || "").includes("新版本") &&
      document.querySelector("#offline-note").textContent.includes("v" + version),
      nextVersion, { timeout: 30000 });
    state = await statusOf(updater.page);
    assert(state.offlineText.includes("v" + currentVersion), "the open page stays on the version in control: " + state.offlineText);
    assert(state.note.includes("继续使用缓存 v" + currentVersion) && state.note.includes("关闭所有巡记页面后重新打开"),
      "note names the running version and how the new one takes effect: " + state.note);
    const waiting = await workerStateOf(updater.page);
    assertEqual(waiting.waiting, "installed", "the new version is installed and waits");
    assertEqual(waiting.active, "activated", "the old version is still the active worker");
    assert(waiting.controlledByActive, "the page is still controlled by the old worker");
    assertEqual(waiting.controllerChanges, 0, "the worker in control did not change while the page was open");
    assertEqual(waiting.marker, "kept", "the page was not reloaded");
    assertEqual((await controllerStatusOf(updater.page)).version, currentVersion, "the worker in control is the old version");
    await shot(updater.page, "19-update-waiting.png");
    await closeContext(updater.context);
    const after = await launchProfile(profile6, base);
    try {
      await waitOfflineState(after.page, "ready");
      await after.page.waitForFunction((version) =>
        document.querySelector("#offline-value").textContent.includes("v" + version),
        nextVersion, { timeout: 20000 });
      state = await statusOf(after.page);
      assertEqual(state.note, "", "no pending-version note once it took over: " + state.note);
      const keys = await after.page.evaluate(() => caches.keys());
      assert(keys.includes(nextCache) && !keys.includes(currentCache),
        "old cache replaced: " + keys.join(","));
      await after.context.setOffline(true);
      await reopenReady(after.page);
      await waitOfflineState(after.page, "ready");
      assert((await statusOf(after.page)).offlineText.includes("v" + nextVersion),
        "page reopened offline runs on the new version");
    } finally {
      await closeContext(after.context);
    }
  } finally {
    swOverride = null;
    try { await updater.context.close(); } catch (e) {}
  }

  assertEqual(foreignRequests.length, 0, "no request leaves the origin in any case: " + foreignRequests.join(","));
  testsRun += 1;
  console.log("[r06] ok");
}

// --- R06-A: the update lifecycle --------------------------------------------
// What the browser really holds for a page: the registration's workers, the
// worker in control, the cache names, and whether this document is still the
// one the user was looking at.
async function workerStateOf(page) {
  return await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    const controller = navigator.serviceWorker.controller;
    return {
      active: reg && reg.active ? reg.active.state : null,
      waiting: reg && reg.waiting ? reg.waiting.state : null,
      installing: reg && reg.installing ? reg.installing.state : null,
      controlled: !!controller,
      // Served by the registration's active worker — not by none.
      controlledByActive: !!controller && !!reg && !!reg.active && controller === reg.active,
      cacheKeys: (await caches.keys()).sort(),
      controllerChanges: window.__roundsControllerChanges || 0,
      marker: window.__roundsMarker || null,
    };
  });
}

// Asks the worker in control which cache version it serves from.  A waiting
// worker answers nothing, so this is the version the page really runs on.
async function controllerStatusOf(page) {
  return await page.evaluate(() => new Promise((resolve) => {
    const worker = navigator.serviceWorker.controller;
    if (!worker) {
      resolve(null);
      return;
    }
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve(null), 3000);
    channel.port1.onmessage = (event) => {
      clearTimeout(timer);
      const data = event.data || {};
      resolve(data.type === "offline-status" ? data : null);
    };
    worker.postMessage({ type: "offline-status" }, [channel.port2]);
  }));
}

// Resolves once the registration holds a worker that finished installing and
// is waiting for the pages on the old version.  (The wait is a promise inside
// the page: a `waitForFunction` predicate must be synchronous — an async one
// returns a promise, which reads as true at once.)
async function waitWaitingInstalled(page) {
  const seen = await page.evaluate(() => new Promise((resolve) => {
    const deadline = setTimeout(() => resolve(false), 30000);
    async function poll() {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.waiting && reg.waiting.state === "installed") {
        clearTimeout(deadline);
        resolve(true);
        return;
      }
      setTimeout(poll, 50);
    }
    poll();
  }));
  assert(seen, "the new worker finished installing and waits");
}

// Counts the changes of the worker in control and plants a marker that only
// survives while this document stays the one the user is working in.
async function watchPage(page, label) {
  await page.evaluate((value) => {
    window.__roundsControllerChanges = 0;
    window.__roundsMarker = value;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.__roundsControllerChanges += 1;
    });
  }, label);
}

// Asks the browser to look for a new worker version; resolves once it has
// found one and started installing it.
async function publishUpdate(page) {
  const found = await page.evaluate(async () => {
    const reg = await navigator.serviceWorker.getRegistration();
    if (!reg) throw new Error("no service worker registration");
    const found = new Promise((resolve) => {
      const timer = setTimeout(() => resolve(false), 10000);
      reg.addEventListener("updatefound", () => {
        clearTimeout(timer);
        resolve(true);
      }, { once: true });
    });
    await reg.update();
    return await found;
  });
  assert(found, "the browser found the new worker version and started installing it");
}

async function waitWorkerSettled(page) {
  const seen = await page.evaluate(() => new Promise((resolve) => {
    // The install may fail within milliseconds: wait until the installing
    // worker has been seen, then until it is gone.
    let seen = false;
    const deadline = setTimeout(() => resolve(false), 30000);
    async function poll() {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.installing) seen = true;
      if (seen && reg && !reg.installing) {
        clearTimeout(deadline);
        resolve(true);
        return;
      }
      setTimeout(poll, 50);
    }
    poll();
  }));
  assert(seen, "the installing worker came and went");
}

// After the last page on the old version closed, asks the running workers
// which of them the registration holds: resolves once the new cache version
// is the active worker and nothing waits any more.  (A page cannot be opened
// to read this — any page would be a client of whichever version is active.)
async function waitTakeover(context, nextCache, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  let last = null;
  while (Date.now() < deadline) {
    const views = [];
    for (const worker of context.serviceWorkers()) {
      try {
        views.push(await worker.evaluate(() => ({
          cache: CACHE_NAME,
          state: self.serviceWorker.state,
          isActive: self.registration.active === self.serviceWorker,
          waiting: self.registration.waiting ? self.registration.waiting.state : null,
        })));
      } catch (e) {
        // A worker that stops while it is asked: the next poll reads again.
      }
    }
    last = views;
    if (views.some((view) => view.cache === nextCache && view.isActive && view.state === "activated" && view.waiting === null)) {
      return views;
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("the new version did not take over after the last page closed: " + JSON.stringify(last));
}

// R06-A: the update lifecycle, with real tabs of one Chrome.  A first install
// activates at once.  An update found while pages are open on the old version
// installs and waits: those pages keep the worker, the cache and the code
// they started with, are never reloaded, and keep saving.  The new version
// takes over only once the last page on the old one is closed; a page opened
// after that runs it, the old cache is gone, another app's cache is not.  A
// new version that cannot install leaves the old version in service.
async function testR06Update(base, tmpDir) {
  console.log("[r06a] update lifecycle: first install, a waiting update with two tabs, takeover after the last tab, a failed update");
  const swSource = fs.readFileSync(path.join(WEB_DIR, "sw.js"), "utf8");
  const match = swSource.match(/CACHE_NAME\s*=\s*"([^"]+)"/);
  assert(match, "web/sw.js must declare CACHE_NAME");
  const currentCache = match[1];
  const currentVersion = currentCache.replace("moonbit-rounds-v", "");
  const nextVersion = String(Number(currentVersion) + 1);
  const nextCache = "moonbit-rounds-v" + nextVersion;
  const origin = new URL(base).origin;
  const foreignRequests = [];
  swOverride = null;
  const lifecycle = await launchProfile(path.join(tmpDir, "r06a-lifecycle"), base);
  const context = lifecycle.context;
  let pageA = lifecycle.page;
  let pageB = null;
  let pageC = null;
  context.on("request", (req) => {
    if (!req.url().startsWith(origin)) foreignRequests.push(req.url());
  });
  try {
    // 1. First install: nothing is in control yet, so it activates at once.
    console.log("[r06a] case 1: first install activates while the page is open");
    await waitOfflineState(pageA, "ready");
    let workers = await workerStateOf(pageA);
    assertEqual(workers.active, "activated", "first install: an activated worker");
    assertEqual(workers.waiting, null, "first install: nothing waits");
    assert(workers.controlledByActive, "first install: the page is controlled by the activated worker");
    let status = await controllerStatusOf(pageA);
    assert(status && status.ready, "first install: the worker in control answers ready");
    assertEqual(status.version, currentVersion, "first install: the version in control");
    await createRound(pageA);
    const ids = await itemIds(pageA);
    const doc = await docOf(pageA);
    const writer = await writerOf(pageA);
    // A cache that belongs to another app on this origin.
    await pageA.evaluate(async () => {
      const other = await caches.open("other-app-cache");
      await other.put("/foreign-marker", new Response("other-app-data"));
    });
    await watchPage(pageA, "tab-a");

    // 2. Two tabs on the old version; the new version is published.
    console.log("[r06a] case 2: with two tabs open, the new version installs and waits");
    pageB = await context.newPage();
    await pageB.goto(base, { waitUntil: "domcontentloaded" });
    await waitReady(pageB);
    await waitOfflineState(pageB, "ready");
    await watchPage(pageB, "tab-b");
    swOverride = swSource.replace(currentCache, nextCache);
    await publishUpdate(pageA);
    for (const page of [pageA, pageB]) {
      await page.waitForFunction((version) => {
        const note = document.querySelector("#offline-note").textContent || "";
        return note.includes("新版本") && note.includes("v" + version);
      }, nextVersion, { timeout: 30000 });
    }
    // active, waiting, controller and cache versions, read on both tabs.
    for (const [page, label] of [[pageA, "tab a"], [pageB, "tab b"]]) {
      workers = await workerStateOf(page);
      assertEqual(workers.waiting, "installed", label + ": the new version is installed and waiting");
      assertEqual(workers.installing, null, label + ": the install is complete");
      assertEqual(workers.active, "activated", label + ": the old version is still the active worker");
      assert(workers.controlledByActive, label + ": the page is still controlled by the old worker");
      status = await controllerStatusOf(page);
      assertEqual(status && status.version, currentVersion, label + ": the worker in control is the old version");
      assertEqual(status && status.ready, true, label + ": the old version is offline-ready");
      assert(workers.cacheKeys.includes(currentCache), label + ": the cache in use is still there: " + workers.cacheKeys.join(","));
      assert(workers.cacheKeys.includes(nextCache), label + ": the new cache is written next to it: " + workers.cacheKeys.join(","));
      const shown = await statusOf(page);
      assertEqual(shown.ready, "ready", label + ": still ready");
      assert(shown.offlineText.includes("v" + currentVersion), label + ": shows the version in effect: " + shown.offlineText);
      assert(shown.note.includes("新版本") && shown.note.includes("缓存 v" + nextVersion) &&
        shown.note.includes("继续使用缓存 v" + currentVersion),
        label + ": the note names the waiting and the running version: " + shown.note);
      assert(shown.note.includes("不会被刷新") && shown.note.includes("关闭所有巡记页面后重新打开"),
        label + ": the note says the page stays as it is and how the new version takes effect: " + shown.note);
      assert(!shown.retryVisible, label + ": nothing to retry");
    }

    // 3. Left open for a while: nothing moves.  No takeover, no reload, no
    //    change of the worker in control.
    console.log("[r06a] case 3: left open, the waiting state is stable");
    await new Promise((resolve) => setTimeout(resolve, 4000));
    for (const [page, label] of [[pageA, "tab a"], [pageB, "tab b"]]) {
      workers = await workerStateOf(page);
      assertEqual(workers.waiting, "installed", label + ": the new version still waits");
      assertEqual(workers.active, "activated", label + ": the old version is still active");
      assert(workers.controlledByActive, label + ": still controlled by the old worker");
      assertEqual(workers.controllerChanges, 0, label + ": the worker in control did not change while the page was open");
      assertEqual(workers.marker, label === "tab a" ? "tab-a" : "tab-b", label + ": the page was not reloaded");
      assertEqual((await statusOf(page)).ready, "ready", label + ": still ready after waiting");
    }
    await goHome(pageA);
    await shot(pageA, "21-update-waiting-two-tabs.png");

    // A page opened while the update waits missed the announcement; it still
    // runs on the old version and must say so.
    console.log("[r06a] case 3b: a page opened during the wait also runs on the old version and says so");
    const late = await context.newPage();
    try {
      await late.goto(base, { waitUntil: "domcontentloaded" });
      await waitReady(late);
      await waitOfflineState(late, "ready");
      await late.waitForFunction((version) => {
        const note = document.querySelector("#offline-note").textContent || "";
        return note.includes("新版本") && note.includes("v" + version);
      }, nextVersion, { timeout: 10000 });
      workers = await workerStateOf(late);
      assertEqual(workers.active, "activated", "page opened during the wait: the old version is the active worker");
      assertEqual(workers.waiting, "installed", "page opened during the wait: the new version still waits");
      assert(workers.controlledByActive, "page opened during the wait: controlled by the old worker");
      status = await controllerStatusOf(late);
      assertEqual(status && status.version, currentVersion, "page opened during the wait: runs on the old version");
    } finally {
      await late.close();
    }
    workers = await workerStateOf(pageA);
    assertEqual(workers.waiting, "installed", "the new version still waits with two old pages left");

    // 4. One tab closes: the other keeps working — it edits and saves on
    //    the old version, and the new one still waits.
    console.log("[r06a] case 4: one tab closed, the other still edits and saves");
    await pageB.close();
    pageB = null;
    workers = await workerStateOf(pageA);
    assertEqual(workers.waiting, "installed", "the new version waits while one page on the old version is open");
    assertEqual((await context.pages()).length, 1, "one tab left");
    await pageA.click("#continue-btn");
    await waitList(pageA);
    await waitRowsEnabled(pageA);
    await renameItem(pageA, ids[0], "机柜 03");
    await setStatus(pageA, ids[0], "issue");
    await addTag(pageA, ids[0], "温度偏高");
    workers = await workerStateOf(pageA);
    assertEqual(workers.waiting, "installed", "still waiting after the edits");
    assertEqual(workers.controllerChanges, 0, "the editing page was not taken over");
    assertEqual(workers.marker, "tab-a", "the editing page was not reloaded");

    // Refreshing the last old page is not closing it: the page comes back on
    // the old version, ready and usable, and is told again that a newer
    // version waits.  Only closing the page lets the new version take over.
    console.log("[r06a] case 4b: refreshing the last old page keeps it on the old version");
    await reopenReady(pageA);
    await waitOfflineState(pageA, "ready");
    await pageA.waitForFunction((version) => {
      const note = document.querySelector("#offline-note").textContent || "";
      return note.includes("新版本") && note.includes("v" + version);
    }, nextVersion, { timeout: 10000 });
    workers = await workerStateOf(pageA);
    assertEqual(workers.active, "activated", "after a refresh the old version is still the active worker");
    assertEqual(workers.waiting, "installed", "after a refresh the new version still waits");
    assert(workers.controlledByActive, "after a refresh the page is controlled by the old worker");
    assertEqual((await controllerStatusOf(pageA)).version, currentVersion, "after a refresh the page runs on the old version");
    await watchPage(pageA, "tab-a-refreshed");
    await pageA.click("#continue-btn");
    await waitList(pageA);
    await waitRowsEnabled(pageA);
    await setStatus(pageA, ids[1], "ok");
    workers = await workerStateOf(pageA);
    assertEqual(workers.waiting, "installed", "the new version still waits after the refresh and the edit");
    assertEqual(workers.controllerChanges, 0, "the refreshed page was not taken over while it was used");
    assertEqual(workers.marker, "tab-a-refreshed", "the refreshed page was not reloaded again");

    // 5. The last tab closes: the new version takes over.  A page opened
    //    after that runs it; the old cache is gone, the other app's is not.
    console.log("[r06a] case 5: after the last tab closes, the new version takes over");
    await pageA.close();
    pageA = null;
    const closedAt = Date.now();
    const views = await waitTakeover(context, nextCache, 10000);
    console.log("[r06a] the new version is the active worker " + (Date.now() - closedAt) + " ms after the last tab closed");
    assert(views.every((view) => view.cache === nextCache), "only the new version is running: " + JSON.stringify(views));
    assert(views.every((view) => view.isActive && view.state === "activated" && view.waiting === null),
      "active is the new version and nothing waits, read from the worker itself: " + JSON.stringify(views));
    pageC = await context.newPage();
    await pageC.goto(base, { waitUntil: "domcontentloaded" });
    await waitReady(pageC);
    await pageC.waitForFunction((version) =>
      document.querySelector("#offline-value").textContent.includes("v" + version),
    nextVersion, { timeout: 20000 });
    workers = await workerStateOf(pageC);
    assertEqual(workers.active, "activated", "an activated worker after the takeover");
    assertEqual(workers.waiting, null, "nothing waits after the takeover");
    assertEqual(workers.installing, null, "nothing installs after the takeover");
    assert(workers.controlledByActive, "the new page is controlled by the new worker");
    status = await controllerStatusOf(pageC);
    assertEqual(status && status.version, nextVersion, "the worker in control is the new version");
    assertEqual(status && status.ready, true, "the new version is offline-ready");
    assert(workers.cacheKeys.includes(nextCache) && !workers.cacheKeys.includes(currentCache),
      "the old cache is gone, the new one is there: " + workers.cacheKeys.join(","));
    assert(workers.cacheKeys.includes("other-app-cache"), "another app's cache survives the takeover: " + workers.cacheKeys.join(","));
    const foreign = await pageC.evaluate(async () => {
      const other = await caches.open("other-app-cache");
      const hit = await other.match("/foreign-marker");
      return hit ? await hit.text() : null;
    });
    assertEqual(foreign, "other-app-data", "another app's cache content is intact");
    const settled = await statusOf(pageC);
    assertEqual(settled.note, "", "no pending-version note once the new version is in effect: " + settled.note);
    assert(!settled.retryVisible, "nothing to retry after the takeover");
    await shot(pageC, "22-update-applied.png");

    // 6. Offline, on the new version: a reload brings back what was saved.
    console.log("[r06a] case 6: offline reload on the new version restores the saved work");
    await context.setOffline(true);
    await reopenReady(pageC);
    await waitOfflineState(pageC, "ready");
    assert((await statusOf(pageC)).offlineText.includes("v" + nextVersion), "offline reload runs on the new version");
    await pageC.click("#continue-btn");
    await waitList(pageC);
    await waitRowsEnabled(pageC);
    assertEqual(await docOf(pageC), doc, "the document is the one that was being edited");
    assertEqual(await writerOf(pageC), writer, "the writer identity is unchanged");
    assertEqual((await itemIds(pageC)).length, 3, "all items restored");
    await assertRowState(pageC, ids[0], { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
    await assertRowState(pageC, ids[1], { badge: "✓ 正常" });
    const counts = await countsOf(pageC);
    assertEqual(counts.total, 3, "total after reload");
    assertEqual(counts.checked, 2, "checked after reload");
    assertEqual(counts.issues, 1, "issues after reload");
    assertEqual(counts.pending, 1, "pending after reload");
    await context.setOffline(false);
  } finally {
    swOverride = null;
    try { await context.close(); } catch (e) {}
  }

  // 7. A new version that cannot install (one of its assets is missing):
  //    the old version stays in service, the page is not told it failed, and
  //    it keeps working online and offline.
  console.log("[r06a] case 7: a new version that cannot install leaves the old version in service");
  swOverride = null;
  const failedUpdate = await launchProfile(path.join(tmpDir, "r06a-failed-update"), base);
  try {
    await waitOfflineState(failedUpdate.page, "ready");
    await createRound(failedUpdate.page);
    const failedIds = await itemIds(failedUpdate.page);
    const failedDoc = await docOf(failedUpdate.page);
    await watchPage(failedUpdate.page, "kept");
    swOverride = swSource.replace(currentCache, nextCache)
      .replace('"./manifest.webmanifest",', '"./manifest.webmanifest",\n  "./missing-asset.svg",');
    await publishUpdate(failedUpdate.page);
    await waitWorkerSettled(failedUpdate.page);
    const failedWorkers = await workerStateOf(failedUpdate.page);
    assertEqual(failedWorkers.installing, null, "the failed install is over");
    assertEqual(failedWorkers.waiting, null, "a version that cannot install does not wait");
    assertEqual(failedWorkers.active, "activated", "the old version is still the active worker");
    assert(failedWorkers.controlledByActive, "the page is still controlled by the old worker");
    assertEqual(failedWorkers.controllerChanges, 0, "the worker in control did not change");
    assertEqual(failedWorkers.marker, "kept", "the page was not reloaded");
    const failedStatus = await controllerStatusOf(failedUpdate.page);
    assertEqual(failedStatus && failedStatus.version, currentVersion, "the worker in control is still the old version");
    assertEqual(failedStatus && failedStatus.ready, true, "the old version is still offline-ready");
    assert(failedWorkers.cacheKeys.includes(currentCache), "the cache in use is still there: " + failedWorkers.cacheKeys.join(","));
    const afterFailure = await statusOf(failedUpdate.page);
    assertEqual(afterFailure.ready, "ready", "a failed update is not a failed offline copy: " + afterFailure.ready);
    assert(afterFailure.offlineText.includes("v" + currentVersion), "still on the old version: " + afterFailure.offlineText);
    assertEqual(afterFailure.note, "", "no pending-version note for a version that never installed: " + afterFailure.note);
    assert(!afterFailure.retryVisible, "nothing to retry: the offline copy is intact");
    await setStatus(failedUpdate.page, failedIds[1], "ok");
    await failedUpdate.context.setOffline(true);
    await reopenReady(failedUpdate.page);
    await waitOfflineState(failedUpdate.page, "ready");
    assert((await statusOf(failedUpdate.page)).offlineText.includes("v" + currentVersion),
      "offline reload still runs on the old version");
    await failedUpdate.page.click("#continue-btn");
    await waitList(failedUpdate.page);
    await waitRowsEnabled(failedUpdate.page);
    assertEqual(await docOf(failedUpdate.page), failedDoc, "the document survives the failed update");
    await assertRowState(failedUpdate.page, failedIds[1], { badge: "✓ 正常" });
  } finally {
    swOverride = null;
    await closeContext(failedUpdate.context);
  }

  assertEqual(foreignRequests.length, 0, "no request leaves the origin in any case: " + foreignRequests.join(","));
  testsRun += 1;
  console.log("[r06a] ok");
}

// --- R06-C: integer boundary, damaged local record, delete-wins --------------
async function storedRaw(page) {
  return await page.evaluate(() => new Promise((resolve, reject) => {
    const request = indexedDB.open("moonbit-rounds", 1);
    request.onerror = () => reject(request.error || new Error("open failed"));
    request.onsuccess = () => {
      const db = request.result;
      let tx;
      try {
        tx = db.transaction("state", "readonly");
      } catch (error) {
        reject(error);
        return;
      }
      const get = tx.objectStore("state").get("current");
      get.onerror = () => reject(get.error);
      get.onsuccess = () => {
        const stored = get.result;
        if (!stored) {
          resolve(null);
          return;
        }
        resolve({ record: stored.record, savedAt: stored.savedAt, revision: stored.revision });
      };
    };
  }));
}

async function waitStoredAfter(page, oldRevision) {
  const deadline = Date.now() + 8000;
  let last = null;
  while (Date.now() < deadline) {
    last = await storedRaw(page);
    if (last && typeof last.revision === "number" && last.revision > oldRevision) return last;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error("stored record did not advance past revision " + oldRevision + ": " + JSON.stringify(last));
}

async function goList(page) {
  await page.click('.nav-btn[data-route="list"]');
  await waitList(page);
}

async function waitErrorWith(page, needles) {
  await page.waitForFunction((list) => {
    const node = document.querySelector("#message");
    return node && !node.hidden && node.dataset.kind === "error" &&
      list.every((needle) => node.textContent.includes(needle));
  }, needles, { timeout: 8000 });
  return (await page.locator("#message").textContent()) || "";
}

async function putStored(page, record, revision) {
  await page.evaluate(({ text, rev }) => new Promise((resolve, reject) => {
    const request = indexedDB.open("moonbit-rounds", 1);
    request.onerror = () => reject(request.error || new Error("open failed"));
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction("state", "readwrite");
      tx.objectStore("state").put({ record: text, savedAt: 1700000000000, revision: rev }, "current");
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error("put failed"));
    };
  }), { text: record, rev: revision });
}

// R06-C: the integer boundary on the real deployment artifact, in real Chrome.
// Bad numbers are refused before the published 0.2.0 library can wrap them;
// refusals are visible, do not claim success and leave the stored record and
// the UI untouched.  A legal record at the maximum clock stays readable and
// exportable while every write is refused.  A damaged stored record is kept
// byte for byte with instructions and a raw backup download.  Valid handover
// files still merge and delete-wins still holds.
async function testR06C(base, tmpDir) {
  console.log("[r06c] integer boundary, damaged local record, delete-wins");
  const initialText = fs.readFileSync(path.join(SAMPLES_DIR, "round-initial.rounds"), "utf8");
  const fixture = (name, text) => {
    const file = path.join(tmpDir, name);
    fs.writeFileSync(file, text, "utf8");
    return file;
  };
  const clock = (value) => initialText.replace(/^clock 3$/m, "clock " + value);
  const firstColumn = "column 1 0 alpha pending";
  const countAs = initialText.replace(firstColumn, firstColumn + "\ntagcount alpha 9223372036854775808");
  const badFiles = [
    ["clock-max-plus-one.rounds", clock("9223372036854775808")],
    ["clock-2p64-plus-one.rounds", clock("18446744073709551617")],
    ["clock-negative.rounds", clock("-1")],
    ["clock-overlong.rounds", clock("999999999999999999999999999999999999999999")],
    ["field-stamp.rounds", initialText.replace("title 1 0 alpha 东门", "title 9223372036854775808 0 alpha 东门")],
    ["tag-count.rounds", countAs],
  ].map(([name, text]) => [name, fixture(name, text), text]);
  const maxMinusOneFile = fixture("clock-max-minus-one.rounds", clock("9223372036854775806"));
  const maxClockFile = fixture("clock-max.rounds", clock("9223372036854775807"));
  const normalFile = path.join(SAMPLES_DIR, "round-initial.rounds");
  const errorNeedles = ["数字", "超出范围", "不能导入"];

  // 1. First import on a blank device: bad files are refused visibly, nothing
  //    is stored and no success is claimed.
  console.log("[r06c] case 1: first import of malformed integer files on a blank device");
  const { context: ctxA, page: pageA } = await launchProfile(path.join(tmpDir, "r06c-a"), base);
  try {
    await waitReady(pageA);
    assertEqual(await storedRaw(pageA), null, "nothing stored on a blank device");
    for (const [label, file] of badFiles) {
      await upload(pageA, file);
      const message = await waitErrorWith(pageA, errorNeedles);
      assert(message.includes("数字") && message.includes("超出范围") && message.includes("不能导入"),
        label + " error is understandable: " + message);
      assert(await pageA.locator("#modal").isHidden(), label + " rejected without a preview modal");
      assertEqual(await storedRaw(pageA), null, label + " stored nothing");
      assert(await pageA.locator("#home-empty").isVisible(), label + " still shows the empty home");
      assert(await pageA.locator("#home-current").isHidden(), label + " does not show a current round");
      assert((await pageA.locator("#message").getAttribute("data-kind")) === "error", label + " message is an error");
    }
    await shot(pageA, "23-integer-import-rejected.png");

    // A normal sample still imports, and writes advance the clock from 3 to 4.
    await upload(pageA, normalFile);
    await waitModal(pageA);
    assert((await modalText(pageA)).includes("新增 3 项"), "normal sample preview");
    await confirmModal(pageA);
    await waitList(pageA);
    await pageA.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
    await waitSaved(pageA);
    const storedA = await waitStoredAfter(pageA, 0);
    assert(storedA.record.includes("\nclock 3\n"), "normal sample record keeps clock 3");
    await setStatus(pageA, "alpha@1", "issue");
    const storedA2 = await waitStoredAfter(pageA, storedA.revision);
    assert(storedA2.record.startsWith("moonbit-crdt-board-local\nversion 1\nwriter "), "normal write record header");
    assert(storedA2.record.includes("\nclock 4\n"), "normal write advances clock to 4: " + storedA2.record);
    assertEqual(await docOf(pageA), "round-demo", "normal sample doc id");
  } finally {
    await closeContext(ctxA);
  }

  // 2. A device that already has a valid record: bad files are refused, the
  //    stored record is untouched, refresh/restart restore it, and export of
  //    the original data keeps working.
  console.log("[r06c] case 2: malformed integer files with an existing local record");
  const profileB = path.join(tmpDir, "r06c-b");
  let b = await launchProfile(profileB, base);
  try {
    await waitReady(b.page);
    await upload(b.page, normalFile);
    await waitModal(b.page);
    await confirmModal(b.page);
    await waitList(b.page);
    await b.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
    await waitSaved(b.page);
    await waitRowsEnabled(b.page);
    const storedBefore = await waitStoredAfter(b.page, 0);
    const originalExportPath = path.join(tmpDir, "r06c-original-export.rounds");
    await exportFile(b.page, originalExportPath);
    const originalSnapshot = fs.readFileSync(originalExportPath, "utf8");
    await goHome(b.page);
    for (const [label, file] of badFiles) {
      await upload(b.page, file);
      const message = await waitErrorWith(b.page, errorNeedles);
      assert(message.includes("不能导入"), label + " error with existing record: " + message);
      assert(await b.page.locator("#modal").isHidden(), label + " with existing record: no preview modal");
      assertEqual(JSON.stringify(await storedRaw(b.page)), JSON.stringify(storedBefore), label + " did not overwrite the stored record");
      await b.page.click('.nav-btn[data-route="list"]');
      await waitList(b.page);
      assertEqual(JSON.stringify(await countsOf(b.page)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), label + " left counts intact");
      await assertRowState(b.page, "alpha@1", { title: "东门", badge: "○ 待检" });
      await assertRowState(b.page, "alpha@2", { title: "机柜", badge: "○ 待检" });
      await goHome(b.page);
    }
    await shot(b.page, "24-integer-import-rejected-existing.png");

    // Refresh keeps the record; closing and reopening the browser keeps it too.
    await reopenReady(b.page);
    await b.page.click("#continue-btn");
    await waitList(b.page);
    await waitRowsEnabled(b.page);
    assertEqual(JSON.stringify(await countsOf(b.page)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "refresh restored the original record");
    assertEqual(JSON.stringify(await storedRaw(b.page)), JSON.stringify(storedBefore), "refresh did not change the stored record");
    // The original data can still be exported, byte for byte.
    const afterExportPath = path.join(tmpDir, "r06c-after-failed-imports.rounds");
    await exportFile(b.page, afterExportPath);
    assertEqual(fs.readFileSync(afterExportPath, "utf8"), originalSnapshot, "export after refusals equals the original snapshot");
    await closeContext(b.context);
    b = await launchProfile(profileB, base);
    await waitReady(b.page);
    await b.page.click("#continue-btn");
    await waitList(b.page);
    await waitRowsEnabled(b.page);
    assertEqual(JSON.stringify(await countsOf(b.page)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "browser restart restored the original record");
    await assertRowState(b.page, "alpha@2", { title: "机柜", badge: "○ 待检" });
    assertEqual(JSON.stringify(await storedRaw(b.page)), JSON.stringify(storedBefore), "browser restart did not change the stored record");
  } finally {
    await closeContext(b.context);
  }

  // 3. Int64 max - 1: one write reaches the maximum, the next write is refused
  //    with a clear message and without wrapping or overwriting anything.
  console.log("[r06c] case 3: max - 1 reaches Int64 max, then writes are refused");
  const profileC = path.join(tmpDir, "r06c-c");
  let c = await launchProfile(profileC, base);
  try {
    await waitReady(c.page);
    await upload(c.page, maxMinusOneFile);
    await waitModal(c.page);
    await confirmModal(c.page);
    await waitList(c.page);
    await c.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
    await waitSaved(c.page);
    await waitRowsEnabled(c.page);
    const beforeWrite = await waitStoredAfter(c.page, 0);
    assert(beforeWrite.record.includes("\nclock 9223372036854775806\n"), "max - 1 imported");
    await setStatus(c.page, "alpha@1", "issue");
    const atMax = await waitStoredAfter(c.page, beforeWrite.revision);
    assert(atMax.record.includes("\nclock 9223372036854775807\n"), "one write reaches Int64 max: " + atMax.record);
    await assertRowState(c.page, "alpha@1", { badge: "! 异常" });
    const storedAtMax = atMax;

    // set_status at the maximum: refused, row unchanged, nothing stored.
    await row(c.page, "alpha@2").locator(".btn-set-issue").click();
    let message = await waitErrorWith(c.page, ["最大值", "无法继续写入", "更换数据文件"]);
    assert(message.includes("仍可查看和导出"), "clock exhausted message explains export still works: " + message);
    await assertRowState(c.page, "alpha@2", { badge: "○ 待检" });
    assertEqual(JSON.stringify(await storedRaw(c.page)), JSON.stringify(storedAtMax), "refused set_status did not write");
    await shot(c.page, "25-clock-exhausted.png");

    // rename at the maximum: refused, title unchanged, nothing stored.
    const target = row(c.page, "alpha@2");
    await target.locator(".btn-rename").click();
    await target.locator(".rename-input").fill("机柜 03");
    await target.locator(".btn-rename-save").click();
    message = await waitErrorWith(c.page, ["最大值", "更换数据文件"]);
    await assertRowState(c.page, "alpha@2", { title: "机柜", badge: "○ 待检" });
    assertEqual(JSON.stringify(await storedRaw(c.page)), JSON.stringify(storedAtMax), "refused rename did not write");

    // add_tag at the maximum: refused, no tag, nothing stored.
    await target.locator(".tag-input").fill("温度偏高");
    await target.locator(".btn-add-tag").click();
    message = await waitErrorWith(c.page, ["最大值", "更换数据文件"]);
    assert(!((await target.locator(".tags").count()) && ((await target.locator(".tags").textContent()) || "").includes("温度偏高")),
      "refused add_tag did not add a tag");
    assertEqual(JSON.stringify(await storedRaw(c.page)), JSON.stringify(storedAtMax), "refused add_tag did not write");
    assert(!message.includes("已保存"), "refusal does not claim a save: " + message);

    // The maximum-clock record is still readable and exportable.
    const exportedMaxPath = path.join(tmpDir, "r06c-max-export.rounds");
    await exportFile(c.page, exportedMaxPath);
    const exportedMax = fs.readFileSync(exportedMaxPath, "utf8");
    assert(exportedMax.includes("\nclock 9223372036854775807\n"), "export carries the maximum clock: " + exportedMax);
    await goList(c.page);
    assertEqual(JSON.stringify(await countsOf(c.page)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "max-clock record counts after refusal");

    // Refresh and browser restart still restore it; writes stay refused.
    await reopenReady(c.page);
    await c.page.click("#continue-btn");
    await waitList(c.page);
    await waitRowsEnabled(c.page);
    assertEqual(JSON.stringify(await countsOf(c.page)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "refresh restored the max-clock record");
    await assertRowState(c.page, "alpha@1", { badge: "! 异常" });
    await assertRowState(c.page, "alpha@2", { title: "机柜", badge: "○ 待检" });
    await row(c.page, "alpha@2").locator(".btn-set-issue").click();
    await waitErrorWith(c.page, ["最大值", "无法继续写入"]);
    assertEqual(JSON.stringify(await storedRaw(c.page)), JSON.stringify(storedAtMax), "refused write after refresh did not change storage");
    await closeContext(c.context);
    c = await launchProfile(profileC, base);
    await waitReady(c.page);
    await c.page.click("#continue-btn");
    await waitList(c.page);
    await waitRowsEnabled(c.page);
    assertEqual(JSON.stringify(await countsOf(c.page)), JSON.stringify({ total: 3, checked: 1, issues: 1, pending: 2 }), "browser restart restored the max-clock record");
    await row(c.page, "alpha@2").locator(".btn-set-issue").click();
    await waitErrorWith(c.page, ["最大值", "无法继续写入"]);
    assertEqual(JSON.stringify(await storedRaw(c.page)), JSON.stringify(storedAtMax), "refused write after restart did not change storage");
  } finally {
    await closeContext(c.context);
  }

  // 3b. Importing a legal snapshot whose clock is already Int64 max succeeds
  //     as a read-only record: readable, exportable, writes refused.
  console.log("[r06c] case 3b: legal record at Int64 max imports read-only");
  const d0 = await launchProfile(path.join(tmpDir, "r06c-d"), base);
  try {
    await waitReady(d0.page);
    await upload(d0.page, maxClockFile);
    await waitModal(d0.page);
    assert((await modalText(d0.page)).includes("新增 3 项"), "max-clock snapshot preview");
    await confirmModal(d0.page);
    await waitList(d0.page);
    await d0.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
    await waitSaved(d0.page);
    await waitRowsEnabled(d0.page);
    const atMax = await waitStoredAfter(d0.page, 0);
    assert(atMax.record.includes("\nclock 9223372036854775807\n"), "max-clock snapshot imported as a legal record");
    const outPath = path.join(tmpDir, "r06c-max-import-export.rounds");
    await exportFile(d0.page, outPath);
    assert(fs.readFileSync(outPath, "utf8").includes("\nclock 9223372036854775807\n"), "imported max-clock record exports");
    await goList(d0.page);
    await row(d0.page, "alpha@1").locator(".btn-set-issue").click();
    await waitErrorWith(d0.page, ["最大值", "无法继续写入", "更换数据文件"]);
    await assertRowState(d0.page, "alpha@1", { badge: "○ 待检" });
    assertEqual(JSON.stringify(await storedRaw(d0.page)), JSON.stringify(atMax), "imported max-clock record untouched by refused write");
  } finally {
    await closeContext(d0.context);
  }

  // 4. A damaged stored record is preserved byte for byte, with visible
  //    recovery instructions, a raw backup download and an explicit
  //    replacement path; no automatic reset or overwrite happens.
  console.log("[r06c] case 4: damaged local record is preserved with recovery instructions");
  const damagedText = "moonbit-crdt-board-local\nversion 1\nwriter alpha\nclock 9223372036854775808\nsnapshot\n" +
    clock("9223372036854775808");
  const profileD = path.join(tmpDir, "r06c-damaged");
  let d = await launchProfile(profileD, base);
  try {
    await waitReady(d.page);
    await putStored(d.page, damagedText, 7);
    await reopenReady(d.page);
    await d.page.waitForSelector("#damaged-record:not([hidden])", { timeout: 8000 });
    const panelText = (await d.page.locator("#damaged-record").textContent()) || "";
    for (const needle of ["无法读取", "原始记录仍原样保留", "没有被覆盖", "下载原始记录备份", "新建巡检"]) {
      assert(panelText.includes(needle), "damaged panel explains recovery (" + needle + "): " + panelText);
    }
    const injected = { record: damagedText, savedAt: 1700000000000, revision: 7 };
    assertEqual(JSON.stringify(await storedRaw(d.page)), JSON.stringify(injected), "damaged record kept byte for byte");
    assert(await d.page.locator("#continue-btn").isDisabled(), "continue disabled for a damaged record");
    assert(await d.page.locator("#home-import-btn").isDisabled(), "import disabled for a damaged record");
    assert(await d.page.locator('.nav-btn[data-route="list"]').isDisabled(), "list nav disabled for a damaged record");
    assert(await d.page.locator("#home-current").isHidden(), "no empty current-round card shown");
    assert((await d.page.locator("#save-status").textContent()).includes("无法读取"), "save status says the record cannot be read");
    await shot(d.page, "26-damaged-record.png");

    // Raw backup download gives the original bytes back unchanged.
    const rawPath = path.join(tmpDir, "r06c-damaged-backup.txt");
    const [rawDownload] = await Promise.all([
      d.page.waitForEvent("download"),
      d.page.click("#export-raw-btn"),
    ]);
    await rawDownload.saveAs(rawPath);
    assertEqual(fs.readFileSync(rawPath, "utf8"), damagedText, "raw backup equals the original damaged record");
    assert((await d.page.locator("#message").textContent()).includes("已导出原始记录备份"), "raw backup message");
    assertEqual(JSON.stringify(await storedRaw(d.page)), JSON.stringify(injected), "raw backup did not change storage");

    // Reload keeps the damaged original and the panel.
    await reopenReady(d.page);
    await d.page.waitForSelector("#damaged-record:not([hidden])", { timeout: 8000 });
    assertEqual(JSON.stringify(await storedRaw(d.page)), JSON.stringify(injected), "reload kept the damaged record");

    // Uploading a valid file while damaged is refused clearly and stores nothing.
    await upload(d.page, normalFile);
    const importMessage = await waitErrorWith(d.page, ["损坏", "新建巡检"]);
    assert(importMessage.includes("无法合并导入"), "import while damaged is refused: " + importMessage);
    assert(await d.page.locator("#modal").isHidden(), "no preview modal while damaged");
    assertEqual(JSON.stringify(await storedRaw(d.page)), JSON.stringify(injected), "refused import kept the damaged record");

    // New round needs an explicit confirmation that names the replacement.
    await d.page.click("#new-round-btn");
    await waitModal(d.page);
    assertEqual(await d.page.locator("#modal-title").textContent(), "替换损坏的本机记录？", "damaged replacement modal title");
    const modalBody = await modalText(d.page);
    assert(modalBody.includes("原始损坏记录不再保留") && modalBody.includes("下载原始记录备份"), "damaged replacement modal body: " + modalBody);
    await cancelModal(d.page);
    assertEqual(JSON.stringify(await storedRaw(d.page)), JSON.stringify(injected), "cancel kept the damaged record");
    assert(await d.page.locator("#damaged-record").isVisible(), "cancel keeps the damaged panel");
    await d.page.click("#new-round-btn");
    await waitModal(d.page);
    await confirmModal(d.page);
    await waitList(d.page);
    await d.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
    await waitSaved(d.page);
    await waitRowsEnabled(d.page);
    const replaced = await waitStoredAfter(d.page, 7);
    assert(replaced.record.startsWith("moonbit-crdt-board-local\nversion 1\nwriter "), "explicit new round replaced the damaged record");
    assert(replaced.record !== damagedText, "damaged bytes are no longer the current record");
    assert(await d.page.locator("#damaged-record").isHidden(), "damaged panel hidden after explicit replacement");
    assertEqual(JSON.stringify(await countsOf(d.page)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "new round works");
    await reopenReady(d.page);
    await d.page.click("#continue-btn");
    await waitList(d.page);
    await waitRowsEnabled(d.page);
    assertEqual(JSON.stringify(await countsOf(d.page)), JSON.stringify({ total: 3, checked: 0, issues: 0, pending: 3 }), "new round survives reload");
  } finally {
    await closeContext(d.context);
  }

  // 5. Valid handover files keep merging across two devices, and delete-wins
  //    still holds through the browser UI.
  console.log("[r06c] case 5: multi-device edits and delete-wins");
  const profileE = path.join(tmpDir, "r06c-e");
  const profileF = path.join(tmpDir, "r06c-f");
  let e = await launchProfile(profileE, base);
  let f = null;
  try {
    await ensureServiceWorker(e.page);
    await createRound(e.page);
    const writerE = await writerOf(e.page);
    const docE = await docOf(e.page);
    const door = writerE + "@1";
    const rack = writerE + "@2";
    const initialPath = path.join(tmpDir, "r06c-e-initial.rounds");
    await exportFile(e.page, initialPath);
    f = await launchProfile(profileF, base);
    await waitReady(f.page);
    await upload(f.page, initialPath);
    await waitModal(f.page);
    await confirmModal(f.page);
    await waitList(f.page);
    await f.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 3, null, { timeout: 8000 });
    await waitSaved(f.page);
    await waitRowsEnabled(f.page);
    const writerF = await writerOf(f.page);
    assert(writerF !== writerE, "second device uses its own identity");
    assertEqual(await docOf(f.page), docE, "second device keeps the document id");

    // E renames, F marks abnormal and tags; both edits survive the exchange.
    await e.page.click('.nav-btn[data-route="list"]');
    await waitList(e.page);
    await waitRowsEnabled(e.page);
    await renameItem(e.page, rack, "机柜 03");
    await setStatus(f.page, rack, "issue");
    await addTag(f.page, rack, "温度偏高");
    const eHandover = path.join(tmpDir, "r06c-e-handover.rounds");
    const fHandover = path.join(tmpDir, "r06c-f-handover.rounds");
    await exportFile(e.page, eHandover);
    await exportFile(f.page, fHandover);
    await upload(f.page, eHandover);
    await waitModal(f.page);
    assert((await modalText(f.page)).includes("新增 0 项，变更 1 项"), "F previews E's rename");
    await confirmModal(f.page);
    await upload(e.page, fHandover);
    await waitModal(e.page);
    assert((await modalText(e.page)).includes("新增 0 项，变更 1 项"), "E previews F's status and tag");
    await confirmModal(e.page);
    for (const page of [e.page, f.page]) {
      await page.click('.nav-btn[data-route="list"]');
      await waitList(page);
      await waitRowsEnabled(page);
      await assertRowState(page, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
    }

    // A deletion tombstone hides the card; an older handover file cannot bring it back.
    const mergedPath = path.join(tmpDir, "r06c-e-merged.rounds");
    await exportFile(e.page, mergedPath);
    const mergedText = fs.readFileSync(mergedPath, "utf8");
    const deletedPath = fixture("r06c-e-deleted.rounds", mergedText.replace(/\nend\n$/, "\ndel " + door + "\nend\n"));
    await upload(e.page, deletedPath);
    await waitModal(e.page);
    let text = await modalText(e.page);
    assert(text.includes("新增 0 项，变更 0 项") && text.includes("合并后共 2 项"), "deletion preview drops the card: " + text);
    await confirmModal(e.page);
    await e.page.click('.nav-btn[data-route="list"]');
    await waitList(e.page);
    await e.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 2, null, { timeout: 8000 });
    assert(await row(e.page, door).count() === 0, "deleted card is hidden");
    await assertRowState(e.page, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });

    // The older handover still lists the deleted card; delete wins.
    await upload(e.page, initialPath);
    await waitModal(e.page);
    text = await modalText(e.page);
    assert(text.includes("新增 0 项，变更 0 项") && text.includes("合并后共 2 项"), "older file cannot revive the card: " + text);
    await confirmModal(e.page);
    await e.page.click('.nav-btn[data-route="list"]');
    await waitList(e.page);
    await e.page.waitForFunction(() => document.querySelectorAll("#item-list .item").length === 2, null, { timeout: 8000 });
    await assertRowState(e.page, rack, { title: "机柜 03", badge: "! 异常", tag: "温度偏高" });
    await shot(e.page, "27-delete-wins.png");
    await reopenReady(e.page);
    await e.page.click("#continue-btn");
    await waitList(e.page);
    await waitRowsEnabled(e.page);
    assertEqual(JSON.stringify(await countsOf(e.page)), JSON.stringify({ total: 2, checked: 1, issues: 1, pending: 1 }), "delete-wins state survives reload");
  } finally {
    try { await e.context.close(); } catch (error) {}
    if (f) { try { await f.context.close(); } catch (error) {} }
  }

  testsRun += 1;
  console.log("[r06c] ok");
}

async function main() {
  const args = process.argv.slice(2);
  let only = "all";
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--screenshots") {
      screenshotDir = path.resolve(args[i + 1]);
      i += 1;
    } else if (args[i] === "--only") {
      only = args[i + 1];
      i += 1;
    }
  }
  const { server, port } = await startServer();
  const base = `http://127.0.0.1:${port}/index.html`;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "rounds-browser-"));
  try {
    if (only === "all" || only === "r02") await testR02(base, tmpDir);
    if (only === "all" || only === "r03") await testR03(base, tmpDir);
    if (only === "all" || only === "h01") await testH01(base, tmpDir);
    if (only === "all" || only === "h02") await testH02(base, tmpDir);
    if (only === "all" || only === "h06") await testH06(base, tmpDir);
    if (only === "all" || only === "r06") await testR06(base, tmpDir);
    if (only === "all" || only === "r06a") await testR06Update(base, tmpDir);
    if (only === "all" || only === "r06c") await testR06C(base, tmpDir);
  } finally {
    if (typeof server.closeAllConnections === "function") server.closeAllConnections();
    await Promise.race([
      new Promise((resolve) => server.close(resolve)),
      new Promise((resolve) => setTimeout(resolve, 1000)),
    ]);
  }
  console.log(`[ok] browser tests passed (${testsRun} scenarios), temp=${tmpDir}`);
}

main().catch((error) => {
  console.error("[fail] browser test:", error && error.stack ? error.stack : error);
  process.exit(1);
});
