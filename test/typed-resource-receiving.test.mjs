import assert from "node:assert/strict";
import test from "node:test";
import { createLivingWebServer } from "../src/fetch.mjs";

const origin = "https://publication.example";
const atom = "application/atom+xml";
const feed = "application/feed+json";
const url = origin + "/feed";
const request = (accept, method = "GET") => new Request(url, { method, headers: { accept } });

test("a Living Web typed resource receives the originally negotiated media type", async () => {
  let authorized = false;
  const reads = [];
  const app = createLivingWebServer({
    origin,
    authorizePublicRead: ({ resource }) => resource === "feed" && authorized,
    pages: [{
      match: "/feed", name: "feed", produces: [atom, feed],
      read: ({ negotiatedType }) => {
        reads.push(negotiatedType);
        return negotiatedType === feed
          ? new Response('{"items":[]}', { headers: { "content-type": feed } })
          : new Response("<feed/>", { headers: { "content-type": atom + "; charset=utf-8" } });
      },
    }],
  });

  assert.equal((await app.fetch(request(feed))).status, 404);
  assert.deepEqual(reads, []);
  authorized = true;
  const weighted = await app.fetch(request(`${atom};q=0.2, ${feed};q=0.9`));
  assert.equal(weighted.status, 200);
  assert.equal(weighted.headers.get("content-type"), feed);
  assert.deepEqual(await weighted.json(), { items: [] });
  const fallback = await app.fetch(new Request(url));
  assert.equal(fallback.headers.get("content-type"), atom + "; charset=utf-8");
  assert.equal(await fallback.text(), "<feed/>");
  const head = await app.fetch(request(feed, "HEAD"));
  assert.equal(head.headers.get("content-type"), feed);
  assert.equal(await head.text(), "");
  assert.equal((await app.fetch(request("image/png"))).status, 406);
  assert.deepEqual(reads, [feed, atom, feed]);
});

test("a Living Web reader cannot substitute another offered type for the selected one", async () => {
  let cancelled = false;
  let status = 200;
  const app = createLivingWebServer({
    origin,
    authorizePublicRead: () => true,
    pages: [{
      match: "/feed", produces: [atom, feed],
      read: () => status === 200 ? new Response(new ReadableStream({
        cancel() { cancelled = true; },
      }), { headers: { "content-type": atom } }) : new Response(null, { status }),
    }],
  });
  const response = await app.fetch(request(feed));
  assert.equal(response.status, 500);
  assert.ok(cancelled);
  assert.doesNotMatch(response.headers.get("content-type") ?? "", /atom\+xml/u);
  for (status of [204, 205, 404]) {
    const bodyless = await app.fetch(request(feed));
    assert.equal(bodyless.status, status);
    assert.equal(await bodyless.text(), "");
  }
});
