# Six-week qualified event inquiries SEO plan

## Week 1 — measurement and validation

- Preserve the homepage title, description and canonical during this experiment.
- Existing GA4 property is used; no new tracking provider.
- `generate_lead`: exactly one event per confirmed Formspree AJAX success (HTTP success and JSON `ok: true`). A failed, rejected or pending request is not a lead. `event_type` is an allowlisted category only.
- `phone_click` and `whatsapp_click`: separate intent signals, not confirmed inquiries. Clicking the desktop quote anchor is not a phone click.
- In GA4 Admin, verify `generate_lead` is marked as a key event and register `event_type` as an event-scoped custom dimension. Do not mark contact clicks, automatic `form_submit`, or generic outbound clicks as confirmed leads. Review enhanced measurement's automatic form events and disable them if they cause confusion. Do not configure user-provided data collection or pass names, phone numbers, addresses, free text or form payloads to Analytics.
- Verify with Tag Assistant / DebugView after deployment; use a clearly labeled test inquiry with the owner's permission. Ensure it arrives in Formspree and exclude test inquiries from sales reporting. Check any applicable consent settings and the current privacy policy.

## Weeks 1–2 — improve homepage conversion

The event rental section directly follows the existing real-photo gallery and describes the two-stall unit, site requirements, delivery/setup/cleaning/removal, and quote factors. The rental, wedding and price guides link to the section. No new price range, equipment specification or capacity guarantee has been invented. Confirm the published service details and any exceptions with the operator before release. The quote form keeps name and phone required; event type and event details remain optional.

## Weeks 3–6 — compare actual qualified leads

Keep a restricted-access sales log outside GA4 (one row per unique inquiry, deduplicating repeat contacts across channels). Sales staff can use a separate restricted contact system to follow up; this reporting log needs no customer contact information.

| Inquiry date | Internal ID | Channel | Source if known | Event type | Qualified? | Reason if not qualified | Quote sent? | Booking confirmed? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

Define a qualified inquiry as a genuine event or field-service request matching the company's offering, location/access, timing and operational capacity. Unknown details are pending, not automatically disqualified. Keep non-event leads separate. Record channel (form, phone, WhatsApp), source only when known, and the outcome manually; a click does not prove an inquiry. Count quote and booking outcomes for the same inquiry cohort, allowing for lag.

Weekly reporting:
- Search Console: Israel, Web search, compare equal complete periods for the same query AND page; track impressions, clicks, CTR and average position for השכרת שירותים ניידים, שירותים ניידים לאירועים and שירותים ניידים מפוארים. Keep homepage and article results separate.
- Baseline supplied by the plan: homepage luxury keyword about position 5, 2 clicks / 484 impressions (0.41% CTR) over three months. Keyword Planner volumes 100–1,000 monthly each for the two broader queries; these are estimates and must be rechecked when interpreting results.
- GA4: compare organic landing pages and confirmed form events; contact clicks separately. Analytics may undercount when blocked or consent is unavailable.
- Sales log: unique inquiries, qualified inquiries, quotes, bookings, qualification rate (qualified / assessed inquiries), quote rate (quotes / qualified inquiries), and booking rate (bookings / qualified inquiries), by event type. Mark small samples and unknown attribution explicitly; do not infer individual Search Console queries or join customer contact data to GA4.

Only create an additional dedicated landing page if a segment repeatedly produces stronger qualified inquiries/quotes/bookings and enough evidence to justify the decision. No speculative new page or SEO title change in this PR.

## Release verification checklist

- Run dependency install using the repository lockfile, TypeScript checking, production build and static export as applicable.
- Verify Hebrew RTL layout at mobile/tablet/desktop widths, gallery images/video unchanged, correct heading and anchor below the gallery, keyboard navigation, and all three article links.
- Confirm page metadata/title/canonical remain unchanged.
- With a mocked Formspree response, test HTTP 200 + `ok: true` (one lead, success status), HTTP 200 + `ok: false`, HTTP 422/429/500, malformed response and network rejection (no lead, fields preserved, retry available). Rapid double-click must issue only one pending request. If a response is lost after acceptance, a retry may duplicate the real inquiry; deduplicate in the sales log.
- Verify optional category empty/selected values and ensure names/phone/message are never included in custom Analytics event parameters. Confirm phone/WhatsApp events fire separately from form success; test header, footer, gallery/hero CTA and contact links across routes. Verify navigation still works when Analytics is blocked.
- Perform a real Formspree test only with authorization; confirm GA4 setup, reporting and sales-log ownership before comparing results.
