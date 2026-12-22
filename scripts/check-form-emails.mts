/**
 * Proves lead-email recipients and labels without sending anything: fetch is replaced, so every
 * Resend call is captured, never made. Field names below are what each live page posts.
 * Run each step FROM ITS OWN checkout: tsx resolves "@/..." against the current folder.
 *
 *   (baseline)  DUMP=/tmp/before.json npx tsx scripts/check-form-emails.mts
 *   (branch)    COMPARE=/tmp/before.json npx tsx scripts/check-form-emails.mts
 */
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

/* eslint-disable @typescript-eslint/no-explicit-any */
for (const k of Object.keys(process.env)) if (/^(DATABASE_URL|GOOGLE|SHEETS)/.test(k)) delete process.env[k];
Object.assign(process.env, { RESEND_API_KEY: "re_fake", RESEND_FROM: "noreply@example.com", RESEND_BCC: "hello@thisismoxi.com" });
let sent: any[] = [];
globalThis.fetch = (async (url: any, init: any) => {
  assert.equal(String(url), "https://api.resend.com/emails", `unexpected network call: ${url}`);
  sent.push(JSON.parse(init.body));
  return new Response("{}", { status: 200 });
}) as typeof fetch;

const pages = JSON.parse(readFileSync("spec/all-pages-elementor-data.json", "utf8"));
let util: any;
(function walk(o: any) {
  if (!o || typeof o !== "object") return;
  if (o.widgetType === "form" && o.id === "1e9e6424") util = o;
  Object.values(o).forEach(walk);
})(pages["14627"]);
const utilFields = util.settings.form_fields.map((f: any) => [f.custom_id, f.field_label]);
const fill = (keys: string[]) => Object.fromEntries(keys.map((k) => [k, k === "email" ? "a@example.com" : `value ${k}`]));

type Case = { name: string; route: string; id?: string; multipart?: boolean; body: any; labels?: string[] };
const cases: Case[] = [
  { name: "utilities 1e9e6424", route: "contact", id: "1e9e6424", body: { form: util.settings.form_name, ...fill(utilFields.map((f: any) => f[0])) }, labels: ["Form", ...utilFields.map((f: any) => f[1])] },
  { name: "homepage scheduler", route: "schedule", body: { form: "AIO Schedule Inspection Form", ...fill(["name", "email", "phone", "address", "city", "state", "zip", "sqftscheduling", "inspectionType", "hearAbout", "sqft", "yearBuilt", "foundation"]), addOns: ["A", "B"], total: "$1" } },
  { name: "contact page", route: "contact", body: { form: "AIO Contact Form", ...fill(["first_name", "last_name", "email", "phone", "message"]) } },
  { name: "careers", route: "contact", multipart: true, body: { ...fill(["first_name", "last_name", "email", "phone", "city", "state", "position", "acknowledgement[]", "resume", "hear_about", "interest", "looking_for", "know_about"]), form: "Job Application Form" } },
];
async function run(c: Case, withId: boolean) {
  sent = [];
  const body = withId && c.id ? { ...c.body, form_el_id: c.id } : c.body;
  let init: any = { method: "POST", body: JSON.stringify(body), headers: { "content-type": "application/json" } };
  if (c.multipart) { const fd = new FormData(); for (const [k, v] of Object.entries(body)) fd.append(k, v as string); init = { method: "POST", body: fd }; }
  const { POST } = await import(pathToFileURL(path.resolve(`src/app/api/${c.route}/route.ts`)).href);
  assert.equal((await POST(new Request("https://x.test/api", init))).status, 200);
  assert.equal(sent.length, 1);
  return sent[0];
}
const labelsOf = (html: string) => [...html.matchAll(/(?:white-space:nowrap|max-width:260px)">([^<]*)</g)].map((m) => m[1]);
const strip = (e: any) => ({ ...e, html: e.html.replace(/(?:white-space:nowrap|min-width:120px;max-width:260px)">[^<]*</g, 'LABEL<') });

const { DUMP, COMPARE } = process.env;
const before = COMPARE ? JSON.parse(readFileSync(COMPARE, "utf8")) : null;
const out: any = {};
for (const c of cases) {
  const e = (out[c.name] = await run(c, !DUMP));
  if (DUMP) continue;
  const labels = labelsOf(e.html);
  const keys = Object.keys(c.body).map((k) => k.replace(/\[\]$/, ""));
  assert.equal(labels.length, keys.length, `${c.name}: row count`);
  labels.forEach((l, i) => assert.ok(l !== keys[i] && !/[_]|[a-f0-9]{7}/.test(l), `${c.name}: raw label ${l}`));
  if (c.labels) assert.deepEqual(labels, c.labels);
  if (c.id) {
    // Generic Elementor name "New Form" is retitled in the email only.
    assert.ok(e.html.includes(">Utilities Help Request<") && !e.html.includes("New Form"), "utilities title");
    if (before) before[c.name].html = before[c.name].html.replace(">New Form<", ">Utilities Help Request<");
  }
  if (before) assert.deepEqual(strip(e), strip(before[c.name]), `${c.name}: something other than labels changed`);
  console.log(`${c.name}\n   to before: ${before?.[c.name].to ?? "-"}  bcc ${before?.[c.name].bcc ?? "-"}\n   to now:    ${e.to}  bcc ${e.bcc}\n   labels before: ${before ? labelsOf(before[c.name].html).join(" | ") : "-"}\n   labels now:    ${labels.join(" | ")}`);
}
if (DUMP) writeFileSync(DUMP, JSON.stringify(out));
console.log(DUMP ? `dumped ${cases.length}` : `PASS: ${cases.length} forms${before ? ", identical to baseline except the label column" : ""}`);
