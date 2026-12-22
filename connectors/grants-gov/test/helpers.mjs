import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const fx = (name) => JSON.parse(readFileSync(fileURLToPath(new URL(`../fixtures/${name}.json`, import.meta.url)), "utf8"));
export const NOW = new Date("2026-12-22T15:00:00Z");
export const noSleep = async () => {};

export function jsonRes(body, status = 200, headers = {}) {
  return { ok: status >= 200 && status < 300, status, headers: { get: (k) => headers[k.toLowerCase()] ?? null }, json: async () => body };
}

/** Offline fetch stub that records every call. handler(path, body, callIndex) -> response | throws. */
export function stubFetch(handler) {
  const calls = [];
  const fn = async (url, init) => {
    const body = init?.body ? JSON.parse(init.body) : null;
    const path = new URL(url).pathname.replace(/^\/v1\/api/, "");
    calls.push({ url, path, method: init?.method, body });
    return handler(path, body, calls.length - 1, init);
  };
  fn.calls = calls;
  return fn;
}

/** Standard happy-path API: two search pages + known details. */
export function happyApi() {
  return stubFetch((path, body) => {
    if (path === "/search2") return jsonRes(body.startRecordNum >= 3 ? fx("search-page2") : fx("search-page1"));
    if (path === "/fetchOpportunity") {
      const f = { 900001: "detail-900001", 900003: "detail-900003", 900005: "detail-900005" }[body.opportunityId];
      return f ? jsonRes(fx(f)) : jsonRes({ errorcode: 4, msg: "not found" });
    }
    return jsonRes({}, 404);
  });
}
