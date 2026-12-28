import assert from "node:assert/strict";
import { test } from "node:test";
import type { Resend } from "resend";
import { confirmSignup, createConfirmToken, JOURNAL_SEGMENT_ID, readConfirmToken, requestConfirmation } from "../src/lib/newsletter.ts";

const signup = { email: "a@example.com", source: "instagram" };
const DAY = 24 * 60 * 60 * 1000;
const err = (name: string) => ({ data: null, error: { name, message: "simulated" } });
const ok = { data: { id: "x" }, error: null };

function fake(send: unknown, create: unknown = ok) {
  const calls: { send: any[]; create: any[] } = { send: [], create: [] };
  const client = {
    emails: { send: async (...a: unknown[]) => (calls.send.push(a), send) },
    contacts: { create: async (...a: unknown[]) => (calls.create.push(a), create) },
  };
  return { client: client as unknown as Resend, calls };
}

test("a confirm token round-trips, hides the address and expires", () => {
  const t = createConfirmToken(signup, "k", 0);
  assert.deepEqual(readConfirmToken(t, "k", 6 * DAY), signup);
  assert.equal(readConfirmToken(t, "k", 8 * DAY), null);
  assert.ok(!Buffer.from(t, "base64url").toString("latin1").includes("example"));
});

test("a confirm token is rejected when altered, empty or made with another key", () => {
  const t = createConfirmToken(signup, "k");
  const raw = Buffer.from(t, "base64url");
  raw[raw.length - 1] ^= 1;
  assert.equal(readConfirmToken(raw.toString("base64url"), "k"), null);
  assert.equal(readConfirmToken(t, "other"), null);
  for (const bad of ["", "abc", "x".repeat(200)]) assert.equal(readConfirmToken(bad, "k"), null);
});

test("signing up only emails the visitor, and saves nothing", async () => {
  const { client, calls } = fake(ok);
  await requestConfirmation(client, { ...signup, email: "A@Example.com" }, "k");
  assert.equal(calls.create.length, 0);
  assert.equal(calls.send[0][0].to, "a@example.com");
  const token = new URL(calls.send[0][0].text.match(/https:\S+token=\S+/)[0]).searchParams.get("token")!;
  assert.deepEqual(readConfirmToken(token, "k"), signup);
});

test("a repeat within the hour counts as sent, a real rejection throws", async () => {
  await requestConfirmation(fake(err("invalid_idempotent_request")).client, signup, "k");
  await assert.rejects(requestConfirmation(fake(err("validation_error")).client, signup, "k"));
});

test("confirming saves to the segment, and the notice says when saving failed", async () => {
  const good = fake(ok);
  assert.equal(await confirmSignup(good.client, signup, "studio@example.com"), true);
  assert.deepEqual(good.calls.create[0][0], { email: signup.email, unsubscribed: false, segments: [{ id: JOURNAL_SEGMENT_ID }] });
  assert.match(good.calls.send[0][0].text, /added to the SLIIQQUE Journal/);
  const unsaved = fake(ok, err("restricted_api_key"));
  assert.equal(await confirmSignup(unsaved.client, signup, "studio@example.com"), true);
  assert.match(unsaved.calls.send[0][0].text, /by hand/);
  assert.equal(await confirmSignup(fake(err("x"), err("y")).client, signup, "studio@example.com"), false);
});
