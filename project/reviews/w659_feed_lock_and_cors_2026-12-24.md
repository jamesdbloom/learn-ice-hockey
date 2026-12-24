# W659: lock the podcast feed, and write the feed's CORS policy (24 Dec 2026)

## Why

The owner's ruling, typed on 24 Dec 2026, answering the question "Do you want me to lock
the feed, write and synthesise a trailer, and write the CDN change for you to apply?":
"please fix all the items you can't i.e. 1,2,3 and 5". That reads as "can", given the
numbered items. Items 1 and 3 of that list are
the feed lock and the CDN change.

- **Lock:** `podcast:locked` stops another podcast host importing the feed and claiming
  the show. Podbase recommends it. W657 left it out because the file says locking is
  the owner's call.
- **CORS:** Podnews reports "this feed is unavailable to browsers". The live feed has
  no `Access-Control-Allow-Origin`: `curl -sI -H 'Origin: https://example.org'` on
  /feed/podcast.xml shows none. So a web-based player cannot fetch it.

## Change

- `site/src/pages/feed/podcast.xml.ts`: `<podcast:locked owner="podcast@learn-ice-hockey.com">yes</podcast:locked>`
  at channel level. The doc comment now records the owner's decision and says to set it to "no" and deploy before
  any host move.
- `infra/cloudfront.tf`:
  - a new `aws_cloudfront_response_headers_policy.feed_cors`. It is a verbatim copy of
    `security` (HSTS, nosniff, referrer, frame DENY, XSS off, CSP, Permissions-Policy,
    COOP, X-Permitted-Cross-Domain-Policies), plus `cors_config`: allowed origins `*`,
    methods GET/HEAD, no credentials, origin_override. A plain GET needs no preflight.
    OPTIONS is not served, because S3 has no CORS configuration, so a request that needs a
    preflight still fails. The comment says so.
  - a new `ordered_cache_behavior` for `/feed/*`, using the `html` cache policy, as the
    feed had under the default behaviour, and the new policy, with the `clean_urls`
    viewer-request function still attached. The first draft left that function off, on the
    grounds that "a feed is a file". The commit-gate BLOCKED this: the function also does the
    www-to-apex 301, so without it www.learn-ice-hockey.com/feed/podcast.xml would have
    answered 200 with a duplicate of the feed.
  - `/rss.xml` is not under `/feed/` and is unchanged.
- **Not applied.** `terraform apply` in `infra/` is the owner's to run. It is an
  OPEN_ITEMS owner row, with the curl check to run afterwards.

## Verified

- Reviewed by the commit-gate twice. The first pass BLOCKED on the missing function, as above.

- `terraform fmt -check` and `terraform validate` pass.
- The full build with the absolute npm binary exits 0. check-podcast-guids passes
  (95 items). The built feed parses and carries the locked tag exactly once.
- check_links, check_facts and check_secrets exit 0. No `content/` file changed.

## What this method could not have found

Whether `terraform plan` shows only the two additions. It reads remote state, and the
owner runs it. Whether CloudFront's quota on response-headers policies has room. Any
directory's reaction to the lock, until it next crawls.
