# Living Web Server

<!-- 561-group-standards:badges:start -->
[![Red Cup Engineering](https://img.shields.io/badge/561%20Group-Red%20Cup%20Engineering-c0392b)](https://github.com/red-cup-engineering)
[![License: MIT](https://img.shields.io/badge/license-MIT-c0392b)](LICENSE)
[![Indigenous data: CARE](https://img.shields.io/badge/Indigenous%20data-CARE-4b6f44)](https://github.com/red-cup-engineering/.github/blob/main/GOVERNANCE.md)
[![Tips welcome](https://img.shields.io/badge/tips-welcome-d4a017)](https://github.com/561-group/.github/blob/main/TIPS.md)
<!-- 561-group-standards:badges:end -->

Living Web Server composes current, independently authorized source readers
with the original TUFTE application. TUFTE owns the page model, rendering,
representation negotiation and accessibility; the shared HTTP owner handles
methods and response policy. The optional Computer Web Server owns Node
transport. MOOSE, ASSIST and other applications can use the same Fetch entry.

## Current source and authority

`createLivingWebServer({origin, authorizePublicRead, home, pages, document})`
returns an application with `fetch(Request)`. `home` and each `page.read`
read current original source. `authorizePublicRead({context, resource})` must
return exactly `true` before any read. A foreign origin refuses before either
reader or authority callback is called. A missing source returns 404.

Readers return an original TUFTE model or an authorized Response. Routes and
content remain with the source application. The same authority governs every
negotiated carrier; an Accept header is never permission to read data.

```js
import { createLivingWebServer } from '@red-cup-engineering/living-web-server/fetch';

const app = createLivingWebServer({
  origin: 'https://example.test',
  authorizePublicRead: ({resource}) => resource === 'home',
  home: () => ({title: 'Current public source', tiles: [{id: 'one', content: 'Welcome.'}]}),
});
```

## Authorized source-read workload

Run `npm run --silent measure:source-read` from this checkout or the unpacked
package with its native dependencies installed. The versioned JSON output
reports request counts, source-reader and authorization calls, body bytes,
and per-request wall time and process CPU time for the original Fetch route.
It uses one controlled publication and live-readings fixture across HTML,
JSON, and RSS, not a cache or simulated renderer.

A cold-authorized sample is the first request that reaches each fixture
representation's reader, not cold process or disk startup. The command checks
private-to-public access, fresh source revisions, revocation and a foreign
origin before accepting the measurements. For comparable timings, repeat on
the same idle runtime and retain individual samples, source and dependency
identities. The in-process body counts are not network or compressed bytes;
no physical power, energy, or carbon is measured. The optional Node listener
and any real application's production reading require separate evidence.
See [the source-read requirement](https://github.com/red-cup-engineering/living-web-server/issues/9).

To compare the original inline and shared house-theme paths, run
`npm run --silent measure:source-read -- --compare-house-theme`. The same
fixtures use TUFTE's authored Early Mac theme in both runs. The candidate
uses the original renderer's stylesheet option and a separately authorized
CSS resource; it fetches that stylesheet after every HTML response, without
simulating a browser cache. It checks ordered CSS (including nonce layout
rules), unchanged page bodies and skip links, the same JSON source model and
RSS bytes, and the same source freshness and denial invariants. TUFTE's JSON
shell fingerprint correctly changes because document options have changed. The report includes
total requests and bytes, first-page-plus-stylesheet bytes, and a separate
body-only projection if repeat stylesheet responses were 304. The 304
projection is not executed, does not remove any requests, and does not
represent CAIRN's installed stylesheet route or a browser cache trace.
No deployed/default behavior is changed.

With the original optional Computer Web Server provider installed, add
`--node-wire` to either command. The isolated fixture uses that provider's
compiled Web and Systems listener on an ephemeral loopback port, with a new
HTTP/1 connection per request. It records received HTTP response bytes
(including headers and framing, but not TCP/IP overhead) and delivered body
bytes separately. It offers gzip and Brotli and reports the coding actually
received, which may be none. This is not a TLS, proxy, browser or keep-alive
benchmark; it does not commission a deployed Living Web host. The original
listener is closed even if the fixture fails.

## Optional authorized Markdown

```js
import { createLivingWebMarkdownProjection } from '@red-cup-engineering/living-web-server/markdown';

// Add to the same original createLivingWebServer configuration:
const representation = {markdown: createLivingWebMarkdownProjection()};
```

When enabling this export, install the Markdown codec version admitted by the
selected TUFTE package's optional peer dependency. TUFTE owns that contract;
Living Web Server adds no converter, HTTP parser, cache, source mirror or read
privilege. HTML/JSON remain available; Markdown is off
by default. Set `markdown: false` on an individual page to keep it off there.

The native negotiator handles `Accept: text/markdown`, weighted preferences,
HEAD and OPTIONS. Actual source URLs resolve relative links. Publisher
Content-Signal, access, security and cache restrictions survive. The chosen
representation varies on Accept, and HTML byte validators, lengths, encodings
and ranges are not reused for Markdown. HTML response bodies and parsed/output
content are bounded. The source application still owns its reader's execution
and deadlines. The representation grants no AI training rights.

The original [requirement](data/records/requirements-records/living-web-server-negotiates-authorized-markdown.json)
and [issue #1](https://github.com/red-cup-engineering/living-web-server/issues/1)
remain the acceptance owners. Run `npm run test:markdown:receiving` in the
source checkout with its declared dependencies installed. Two application
fixtures exercise changes to original source, denied access, publisher policy,
retained HTML and JSON, weighted negotiation, HEAD, OPTIONS, and byte limits.
TUFTE and Markdown own the shared projection and codec. Published-package
receiving, public application receiving and any Cloudflare comparison require
separate evidence.

## Declared feed and asset representations

A page may declare `produces` (one to four distinct, exact MIME names, no
wildcards or parameters) when its reader returns an original `Response`, such
as RSS, Atom, JSON Feed, CSS or sitemap XML from the source's own producer.
Living Web Server registers that route as a TUFTE/HTTP resource with exactly
those types, so `Accept` negotiation answers 406 for anything else.

```js
pages: [{match: '/feed.rss.xml', name: 'rss', produces: ['application/rss+xml'],
  read: () => new Response(currentRss(), {headers: {'content-type': 'application/rss+xml; charset=utf-8'}})}]
```

`authorizePublicRead` runs before the reader. For a route with several media
types, use the reader's `context.negotiatedType` to select the source
representation. Successful responses with representation content must return
that exact media type. A mismatched response or a TUFTE model from a typed
reader fails. Accepted bytes, status and headers are the source's own.

## Instance themes

`document.theme` takes a TUFTE theme (a `{name, styles, themeColor}` object
or a theme name TUFTE admits) and applies it to every HTML page of the
instance. It is checked when the instance is composed: an unadmitted name or
styles containing a `</style>` breakout throws. JSON and Markdown projections
are unaffected; a theme changes no source data, rights or routes. The check is
not a WCAG or CSS-sandbox guarantee: test contrast, keyboard, zoom and reflow
on rendered pages.

```js
document: {theme: {name: 'field-manual', themeColor: '#775015',
  styles: 'body[data-tufte-theme=field-manual]{--tufte-accent:#775015;}'}}
```

## Transport separation

Edge and Cloudflare consumers use `./fetch`; they need no Node HTTP listener.
An application importing the root for `serveLivingWebServer` installs the
optional `@red-cup-engineering/computer-web-server@0.6.2` peer and calls
`serveLivingWebServer(app, {hostname, port, trustProxy})`. Trusted proxy input
requires the original loopback listener. The optional Markdown export also
imports no Node transport or filesystem source reader.

Native receiving commands and the exact supplier selections are in
`package.json`. The original ASSIST RFC 6068 contact link remains ordinary
source-owned content; neither this application nor the Markdown projection
sends email.


## Recoverable image resources

The optional `./images` capability declares PNG or passive SVG images through
this same source-authorized application. Its exact optional peer is SHP 0.4.0.
An image is received as the existing named SHP material; structure, dimensions
and byte identity are checked before creating the original response.

```js
import { createLivingWebServer } from '@red-cup-engineering/living-web-server/fetch';
import { livingImagePage } from '@red-cup-engineering/living-web-server/images';

const app = createLivingWebServer({
  origin: 'https://observations.example',
  authorizePublicRead: originalSourceAuthority,
  pages: [livingImagePage({
    match: '/settlement.svg', name: 'settlement-image',
    mediaType: 'image/svg+xml', read: readCurrentOriginalImageMaterial,
  })],
});
```

The source is read on each admitted request, after origin, media negotiation
and the existing authority callback. The response preserves the admitted image
bytes and derives content length and ETag from those bytes. Cache policy defaults
to `no-store`; the publisher may supply its own `cacheControl`. No image digest
is used as an authorization. Missing source returns 404, unoffered media 406,
foreign origin 421, and malformed source is refused. The helper adds no router,
image mirror, artifact cache, automatic execution or independent truth store.

`test/images-independent-receiving.test.mjs` runs an actual Metrologic
settlement through XML's source-bearing radial, SHP image material and packet,
and the real Fetch application's SVG/PNG/HTML response paths. The core Fetch
entry remains usable without the optional image peer. The image helper itself
is portable; the Node listener remains the separate existing capability.

### Image workbench

`npm run example:images -- ./dist/image-workbench.html` builds the included
[image workbench](examples/image-workbench.md) into one offline HTML file.
It computes an illustrative settlement through Metrologic, displays a recoverable
SVG, and writes a compact indexed PNG with the same complete CBOR source and
view. Its visible four-color symbol carries the source identifier. The example
can encode text, inspect PNG/SVG payloads, scan PNG/JPEG pixels, regenerate the
original SVG from a PNG payload, and download the images and visible SHP packet.
The complete packet also passes the original CloudEvent producer and reader.

The example and its browser receiver use the declared development providers.
They perform no installation or external fetch. Build receipts record source
modules, artifact identities and actual byte sizes. The receiver checks real
downloads, refusals, mobile layout and JavaScript-disabled packet display.

## Exact-origin application hosting

The `./host` export supplies `createLivingWebHost({applications})` and
`serveLivingWebHost(host, {hostname, port, trustProxy})`. Each application supplies
its original `origin` and `fetch` method. Construction admits HTTPS or loopback
HTTP origins, rejects canonical duplicates, and captures the bound handler.
The existing Web/HTTP dispatcher selects exact origins; an unknown scheme,
host or port returns 421 before any application callback. No default site exists.
Supported request execution context reaches the original application. Source
reading, authorization, federation routing, queues and ownership remain with their
respective application owners. The Node adapter loads only when serving starts;
trusted forwarding requires a loopback listener. Close the returned listener
before releasing application ownership.

This does not change the single-site compiled Fetch/Node entry. Native and packed
host receiving is enrolled in `test/host.test.mjs`, alongside the existing
Markdown representation receiver. Publication and downstream MOOSE receiving
are separate from this source contract.
