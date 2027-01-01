# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.8.0] - 2027-01-01

### Added
- `/rider-information` — race-weekend schedule (race-pack collection,
  start/podium/final-sweep times), links into the existing route pages,
  rider checklist, medals & prizes summary, and downloads for the Race
  Rules, Prize Schedule, and a new Medal Presentation Sheet.
- `/prizes` — full Open, Junior, and KOM/QOM prize tables (₦15,500,000
  total) transcribed from the official Prize Schedule, plus eligibility
  rules and the same two PDF downloads.
- A "Rider Information" entry point beside Register in the nav, mobile
  nav, and homepage hero; the existing footer link of the same name
  (previously a placeholder pointing at `/routes/170`) now opens the
  real page.

## [1.7.0] - 2026-12-03

### Added
- Site-wide NGN/USD currency toggle (registration fee, merch upsell,
  `/shop`, Home's fees section, the shop order confirmation email),
  persisted per-browser via `localStorage` and backed by
  ExchangeRate-API's live rate with a ₦1,410/$1 fallback — lets riders
  actually pay in USD, which Paystack's international payments require
  even with the dashboard feature enabled. A 2% buffer is applied on
  top of the fetched rate for USD conversions, to guard against FX
  slippage and card-processing fees; NGN prices are unaffected.

### Fixed
- Registration and shop payment verification no longer hard-rejects
  any non-NGN transaction — a successful USD charge was previously
  treated as invalid, with no Sheet row or confirmation email sent.

## [1.6.0] - 2026-12-02

### Added
- `/shop`'s size pickers now show a "View size guide" dropdown under
  Jersey, Short-Finger Gloves, Bib Shorts, and Socks, with a full
  measurement table (and an EU/Asia badge noting which sizing
  standard it uses) — previously only Socks showed any figures at
  all, and the badge sat ambiguously next to the item name rather
  than the table it describes.

### Changed
- Short-Finger Gloves' measurements corrected to the client's latest
  Monton MT018 reference chart: flat half-measurements (Palm width,
  Palm length, Wrist width, Thumb length) in place of the previous
  circumference-style figures, and only S/M/L/XL offered (XS/2XL are
  not supplied).

## [1.5.0] - 2026-11-25

### Added
- `/accommodation` now shows a photo gallery of Nordic Hotel Lagos
  (pool, a guest room, the entrance, the gym, and the lobby) between
  the offer card and the booking form.

## [1.4.0] - 2026-11-24

### Changed
- `/shop`'s socks size picker now shows the EU shoe-size range under
  each letter size (S 36–39, M 39–42, L 42–45), so buyers can size by
  measurement instead of guessing from the letter alone.

## [1.3.0] - 2026-11-23

### Changed
- `/partners` rebuilt again to match the organiser's approved mockup
  and content doc — now grouped into Featured Partners, Institutional
  Partnership, Race-day Support, Lagos Host Cycling Clubs and a Rider
  Accommodation Offer strip, replacing the previous single flat
  sponsor grid. Adds Lagos State Sports Commission, Medbury, AVIS,
  Pocari Sweat, Cycology Lagos and Cyclotron to the confirmed list;
  the "Book reservations" link now routes to the new `/accommodation`
  page instead of an external URL. Adds Forvis Mazars to Race-day
  Support (logo only, pending confirmed billing/copy). Medbury's logo
  renders larger than AVIS/Pocari Sweat's per the organiser's request,
  and all card and logo-tile padding was tightened across the page so
  logos render clearly instead of looking tiny inside oversized boxes.
- `/shop` no longer gates "Add to Cart" / "Buy Now" / "Pay" behind a
  `?email=` link — anyone can start a purchase now; email is still
  required and validated at checkout, unchanged.
- Kit-collection copy (registration confirmation email, Terms page)
  no longer states specific collection dates or a "not available for
  collection on race day" claim, since logistics aren't confirmed yet
  — now says collection details will be communicated before race day.
  `/shop` now shows the same note under "Shop the Kit", so it's visible
  before checkout rather than only in Terms and the confirmation email.
- `/partners` page refreshed to match the confirmed sponsor list:
  replaced the old "Headline Partners" and "Commercial"/"Government"
  sponsor-tier sections (Quest Oil, Elektron, Avis, Watch Galleries,
  and others never confirmed by the client) with a single confirmed-
  partners grid reusing Home's sponsor data (Lagos State Government,
  CETPower, Nordic Hotels, NNPC). The stats strip's unverified "120+
  Riders Reached"/"12 Commercial Partners"/"8 Government Bodies"
  figures are replaced with only verifiable counts. Fixed a leftover
  "Eko Atlantic City" venue reference in the page's "Why Partner"
  copy to "Victoria Island", and added a photo strip reusing Home's
  confirmed race photography.
- Shop hero copy no longer says "Purchasing opens soon" — the shop
  has been live and taking real orders for a while; now reads
  "Available to order now".
- Home's Hero copy (desktop and mobile) now mentions both distances
  and that one entry covers either, per the client's suggested
  opening copy — previously only described the 170km route. The
  footer's similar summary line was also updated to mention both
  distances.

### Added
- New `/accommodation` page with a Nordic Hotel Lagos booking-request
  form (name, address, email, phone). Submissions log to a new
  `accommodation-bookings` Sheet tab, notify Nordic Hotel Lagos (cc
  Dynastar Sports & Education Foundation) by email, and send the
  guest a confirmation email. The Accommodation nav tab is no longer
  greyed out.
- A "Mock-up" badge on shop product images (catalogue cards, the
  register upsell cards, and the product detail sheet) — these three
  images are AI-generated renders, not production photography, per
  the client's request to label illustrations as such until real
  samples exist.

- Early-bird registration price (₦25,000) now runs through 20 November
  2026 instead of 15 November 2026; the standard ₦35,000 price takes
  over from 21 November.

### Added
- Merch stock counters on `/shop` and the registration upsell: each
  size button in a product's detail view shows how many units are
  left, or "Sold out" (disabled) once a size reaches zero. The
  Complete Kit and Rider Bundle show a separate count for each of
  their component items (jersey by gender, gloves, socks, bib
  shorts) rather than one number for the whole bundle, since those
  components share physical stock with the standalone products.
  Stock totals live in a new, hand-maintained `shop-inventory` Google
  Sheet tab (`guideId`/`size`/`total` columns); remaining units are
  computed by subtracting what's already been sold, counted from the
  existing `shop-orders` rows — no auto-decrementing write, so there's
  no new concurrency risk. Leaving an item/size out of that tab simply
  shows no counter for it; leaving the whole tab out disables the
  feature entirely (today's behaviour, unchanged). Requires
  redeploying `scripts/google-apps-script.gs`'s new read endpoint
  before stock data can show up live.

### Changed
- Every page now says "Victoria Island" instead of "Eko Atlantic
  City"/"Eko Atlantic" when stating the race's venue — hero copy,
  footer, route stats/start-wave text, route maps' start labels, the
  registration/confirmation-email venue line, `/routes/170` and
  `/routes/70` metadata, and the root layout's metadata. Per the
  client's review, the specific venue isn't confirmed yet; historical
  references unrelated to this race's own venue (e.g. the "Eko
  Atlantic Night Crit" seeding event) are left unchanged.
- Support-station count corrected from "10+" to "5" on the routes page
  and Home's stat row, matching the client's approved operational plan.
- Volunteer page now asks for 100 volunteers (was "500+") and the hero
  copy now mentions role-specific training, a route familiarisation
  session and an assigned duty date per volunteer, per the client's
  review.

### Fixed
- The 94.5km Medio Fondo route is no longer referred to as "70" in
  user-facing copy: a Community page fundraising card and a Home
  seeding-event entry both still referenced the old distance.
- The interactive route map no longer hardcodes "Epe" as the far-end
  marker label for both routes — the Medio Fondo's GPX track doesn't
  actually reach Epe, so `/routes/70`'s map now shows a generic
  "Turnaround Point" there instead; `/routes/170` keeps "Epe", its
  confirmed real GPX turnaround.

### Changed
- Registration form fields regrouped from five sections into three:
  Personal Information (now also holds Distance and the ID fields,
  with a short note explaining why an ID is requested), Emergency
  Contact, and an optional Cycling Details section (speed, cycling
  license/club, insurance). The registration fee is now shown up
  front, before a distance is even selected, since pricing is flat
  across both distances.

### Fixed
- "Expected Average Speed" is no longer a required field on
  registration — it's moved into the new optional Cycling Details
  section.

### Changed
- Home page sections reordered per the client's review: hero →
  distance cards → new Fees & What's Included → training calendar →
  shop preview → new Travel & Accommodation → sponsors → gallery →
  new Get in Touch, with the sections not covered by that sequence
  (race-day countdown, About the Ride, figures, community) kept and
  moved to after the new flow rather than removed. Travel &
  Accommodation is a placeholder linking to `/discover` until the
  organiser's homepage-specific copy is ready.
- Nordic Hotels and NNPC added to Home's Sponsors section, alongside
  Lagos State Government and CETPower.

### Changed
- Top navigation simplified to the client's five-tab structure: Home,
  Event, Accommodation, Shop, Partners. "Event" is a new dropdown
  (same mechanism the old "Routes" dropdown used) linking to Overview,
  both route pages, Results, Gallery and Volunteer — none of those
  pages moved, so no URLs changed and no redirects were needed.
  "Accommodation" shows as a grayed-out, non-clickable tab (no content
  yet). "Partners" is now visible and relabeled from "Sponsors &
  Partners". "Community" moves out of the top nav to the footer only.
  The route-availability gating that used to disable the whole
  "Routes" link pre-registration now applies to the two route links
  individually inside the Event dropdown.
- Footer gains a third "Legal" link group (Contact, Privacy, Terms)
  and adds Volunteer/Community to "The Event" group; "Contact" opens a
  `mailto:` link using the event's own contact email rather than a
  page.

### Added
- New `/privacy` and `/terms` pages with real, platform-specific
  content (registration/ID handling, payment via Flutterwave/
  Paystack, the existing medical waiver, FinishTime results, kit and
  volunteer terms) — a reasonable general policy pending the
  organiser's own legal-reviewed version, so the new footer links
  don't 404.

## [1.2.0] - 2026-10-29

### Changed
- Both transactional emails (registration confirmation, shop order
  confirmation) now show the actual EKO170 logo in the header instead
  of the "EKO170" text wordmark.
- `shop-orders` Sheet rows no longer pack a product's size selections
  into one `itemsJson` blob column — each selection (e.g. "Jersey",
  "Socks", "Bib Shorts — Men & Women") now gets its own column, with
  a grouped pick's variant included in the value (e.g. "L (Men's)")
  since the column name alone doesn't say which alternative was
  chosen. A cart with multiple items now writes one row per item
  (sharing the same `refCode`) instead of one row per order, since a
  single flat row can't hold a variable number of items without
  either a blob or an unbounded set of item1_X/item2_X columns.

### Added
- A "Shop" navbar link.
- A new `/shop` page and a "Shop" section on Home (right below
  Courses) listing the client's three real merch items — Flux Block
  Bib Shorts (₦117,000), the Rider Bundle (jersey, gloves, and socks,
  ₦118,000), and the Complete Kit (everything in the Rider Bundle plus
  the bib shorts, ₦230,000, saving ₦5,000) — each with a size guide
  transcribed from the client's Monton reference sheets.
- Merch purchasing on `/shop`: the catalogue is always browsable, and
  each product card opens a detail modal (desktop) / bottom sheet
  (mobile) with size/gender pickers. Add to Cart, Buy Now, and the
  cart's Pay button are all disabled unless the page was opened with
  `?email=...` in the URL — not by typing an email into a field — so
  purchasing only works for a rider who followed their personal
  EKO170 link. A cart (multi-item, quantities) checks out with that
  email plus a name, paid via the existing payment gateway. Orders
  are logged to a new `shop-orders` Google Sheet tab and confirmed by
  email, regardless of whether they came from `/shop` or the
  registration upsell below.
- An optional "Add Merch to Your Order?" section on `/register`
  (behind `MERCH_UPSELL_ENABLED`), placed after the medical waiver: a
  compact, always-3-across preview grid (small image + name + price,
  no collapsing to one column as more products are added later)
  opens the same size-picker sheet as `/shop`, with a single "Add to
  Order" button (no separate Buy Now — there's no standalone checkout
  here, everything pays together when the form submits) that only
  activates once the rider has entered their email in the form above.
  Whatever's picked is folded into one combined charge with the
  distance fee. The order lands in the same `shop-orders` tab as a
  standalone purchase would, using that same email plus the rider's
  name.
- The fee summary box now always shows a "Total" once a distance is
  picked (on top of "Registration Fee"), so riders see exactly what
  they're about to pay even before adding merch; a "Merch" row joins
  it once something's added.
- `/shop`'s own catalogue grid gets the same always-3-across compact
  treatment as `/register`'s preview grid, so it no longer collapses
  to a single column on narrow screens; `ProductCard` gained a
  `compact` variant (small thumbnail + name + price, no description)
  shared by both.

### Fixed
- A product's "View Details" opened both the desktop modal and the
  mobile bottom sheet at once (both were portaled to `document.body`,
  so CSS alone couldn't hide one) — now exactly one mounts, picked
  from the actual viewport width.
- `/shop`'s catalogue and Add to Cart / Buy Now / checkout were
  incorrectly gated behind `MERCH_UPSELL_ENABLED` — that flag now
  only controls the `/register` upsell section. `/shop` is always
  browsable; purchasing there is gated solely by `?email=...`.
- `/shop`'s Buy Now only added the item to the cart, identically to
  Add to Cart, without actually taking the rider anywhere — now it
  also opens the cart so they can add their name and pay right away;
  Add to Cart still just increments quietly so browsing isn't
  interrupted.

### Changed
- `/routes/170` and `/routes/70` reorder their operational-flow and
  elevation-profile images above the Interactive Map (previously
  below); the hero, sub-nav, entries, description, start, and finish
  sections are removed from these pages for now (kept commented, not
  deleted, in case they're needed again).
- Their Download GPX button is now filled (brand-green background,
  white text) instead of outlined, for more visual weight.
- The navbar's "Routes" item is now a dropdown-only trigger (EKO 170 /
  EKO 94.5) — it no longer links anywhere itself, and its "Interactive
  Map" entry is dropped along with the page it pointed to.
- "Volunteer" is hidden from the navbar (kept in `PRIMARY_NAV`, not
  deleted, matching the existing hidden-link pattern for Discover and
  Sponsors & Partners).
- Home's "Full Race Details" links, the footer's "The Race"/"Route"/
  "Rider Information" links, and every other link that pointed at the
  retired `/routes` overview page now go to `/routes/170`.
- Updated the Rider Bundle product photo
  (`public/images/shop/rider bundle.jpeg`).

### Removed
- The `/routes` overview page is deleted — its hero, course overview,
  category cards, support section, and interactive map were all
  superseded by each route's own page at `/routes/170` and
  `/routes/70`.

## [1.1.0] - 2026-10-24

### Added
- Home's Sponsors section adds the client's new CETPower logo
  (`public/sponsors/cetpower.png`), linking out to
  `https://cetpower.com/`; sponsor logos are now clickable, with the
  existing Lagos State Government logo pointing to `#` until a URL is
  provided.
- Home gains a "12-Week Training Calendar" section right after
  "Courses", linking to a downloadable PDF
  (`public/docs/EKO170_2027_12_Week_Rider_Training_Calendar.pdf`)
  with the client's 19 Oct 2026 – 10 Jan 2027 training plan for both
  distances.

### Fixed
- `/routes/170`'s operational-flow and elevation-profile images are
  updated to the client's latest versions, with `ROUTE_170_DETAIL`'s
  recorded width/height corrected to match (was stretching the images
  since the new files have different pixel dimensions than the old
  ones).

## [1.0.0] - 2026-10-16

### Added
- `/routes/170` and `/routes/70` each add, stacked beneath their existing
  Interactive Map, the client's operational route-flow infographic and
  elevation-profile chart for that distance, plus a "Download GPX" button
  that downloads the matching file (`eko170-2027-gran-fondo.gpx` /
  `eko170-2027-medio-fondo.gpx`) with no multi-file JS trickery needed —
  a new single-route `RouteGpxDownload` component alongside the existing
  "download both" button used on the `/routes` overview page.
- Home's "Race Options" cards (`ChooseDistance`) now route to their
  distance's detail page on click — `/routes/170` for Gran Fondo,
  `/routes/70` for Medio Fondo — via a new `DistanceCard.href` field;
  the existing "Terrain" row keeps linking to registration.

### Changed
- `/routes`' "Two Distances. One City." cards (`route-categories.tsx`) no
  longer overlay the distance value on top of the route image — it now
  renders in its own block beneath the (now text-free) image, above the
  card title, matching the same cleanup already applied to Home's Race
  Options cards.
- Home's Race Options cards and `/routes`' "Two Distances. One City."
  cards now use the client's official operational route-flow images
  (`eko170-170.jpeg` / `eko170-94.5.jpeg`) in place of the earlier
  placeholder route-vote/medio-fondo map images.
- Home's section under "Race Options" (`EventCardSection`) drops "The
  Event" card and the four-stat grid (Gran Fondo/Medio Fondo Distance,
  Race Location, Race Date); the "Registration Open" card now renders
  after the Race Day Countdown instead of before it.
- `/routes/170` and `/routes/70`'s "Welcome" section (`introBody`) now
  uses the client's updated route-specific copy instead of the earlier
  flagship/intro-level description text.
- `/routes/170` and `/routes/70`'s "Online Race Entries" eyebrow line now
  reads "The Gran Fondo EKO170 Lagos Cycle Race" / "The Medio Fondo
  EKO170 Lagos Cycle Race" (new `RouteDetailData.raceName` field) instead
  of the redundant "The EKO 170 EKO170 Lagos Cycle Race" it produced by
  reusing `navLabel`.
- Home's "Choose Your Distance" section, renamed "Race Options", now
  sits in the slot right after the ticker, replacing the Route
  Announcement block there; `RouteVoteSection` is commented out in
  `home-revamped.tsx`/`home-mobile-sections-revamped.tsx`, not deleted.
- Race Options cards no longer overlay the distance value/tagline text
  on top of the route image — the "170 KM"/"94.5 KM" value now renders
  in its own block directly beneath the (now text-free) image, and the
  "The Full Distance"/"For Strong Riders" tagline text is dropped
  entirely (`DistanceCard.tagline` removed from `types.ts`/
  `constants.ts` as it had no other use).
- The "Discover" link is hidden from both the desktop and mobile nav
  bars (`nav-discover` now has `hidden: true` in `PRIMARY_NAV`); the
  `/discover` page and its other links (e.g. footer "Spectators")
  are unaffected.
- Home's "Race Options" cards and `/routes`' "Two Distances. One City."
  cards are now the exact same component (`RaceOptionCard`, new in
  `features/base/components/`), reused as-is rather than kept as two
  near-duplicate card implementations; `/routes`' cards pick up the
  tags row and "Terrain → Register" link they were missing, plus
  Home's longer per-route description text. New shared
  `RaceOptionCardData` type in `lib/types.ts`; `DistanceCard`,
  `DISTANCE_CARDS`, `RouteCategoryCard`, and `ROUTE_CATEGORY_CARDS`
  are all removed in favor of one `RACE_OPTION_CARDS` array in
  `routes/constants.ts`.
- Race Options / Two Distances card images switch from `object-contain`
  to `object-cover` (filling the fixed image box edge-to-edge instead
  of letterboxing) with the box's backdrop changed from
  `bg-brand-teal` to white, since the actual images aren't the box's
  2:1 ratio and were leaving a visible dark strip top/bottom.
- Home's "Race Options" heading (`ChooseDistance`) is renamed
  "Courses".

### Fixed
- Registration payment failures are now actually logged. Both webhooks
  (`api/webhooks/paystack`, `api/webhooks/flutterwave`) previously did
  nothing at all when server-side re-verification rejected a payment —
  no Sheet row, no email, and no trace of why. They now `console.error`
  with the gateway's transaction reference so a rejected payment can be
  investigated instead of vanishing silently. `sheets-client.ts` and
  `email-client.ts`'s existing failure logs were also missing which
  submission/recipient failed — both now log the row/reference/
  recipient alongside the error so a failure can be manually followed
  up on, not just noticed.

### Changed
- Registration confirmation email replaced with the client's final
  copy (`lib/server/email-client.ts`) — new subject line, rider-guide
  and race-pack-collection details, note that either distance may be
  ridden regardless of what was selected at registration. Dropped the
  amount-paid receipt line (no longer part of the copy) and the raw
  `[Distance · KM]` form string is now reformatted to match the
  client's exact phrasing (e.g. "170 km Gran Fondo").

### Added
- Home's hero section (desktop and mobile) now shows the same
  early-bird pricing banner as the registration form, extracted into a
  shared `EarlyBirdBanner` component (`features/base/components/`) so
  both stay in sync — a `dark` variant handles the hero's video
  background, where the form's light styling wouldn't read.

### Changed
- "Medical waiver" renamed to "medical/liability waiver" throughout
  the registration flow's user-facing copy (checkbox-gate link,
  acceptance confirmation, server-side validation message, Sheet
  column label) — the legal document's own title ("Liability and Risk
  Declaration") is unchanged.
- Route detail pages' hero distance label now renders uppercase
  ("EKO 170" / "EKO 94.5") instead of lowercase ("eko 170" / "eko 94.5").

### Removed
- "More About the EKO 170" / "More About the EKO 94.5" sections
  dropped from `/routes/170` and `/routes/70` (`RouteMoreAbout`
  component and its sub-nav entry deleted; `moreAboutCards` field
  removed from `RouteDetailData`).
- Community page's stat row drops "Raised for Causes" and "Waste
  Recycled", leaving Volunteers and Cycling Clubs in a centered
  two-column layout (previously a four-column grid).

### Added
- Registration form now requires accepting a medical waiver before
  checkout: a shadcn `Dialog` (`register/components/medical-waiver-
  dialog.tsx`) shows the full "Liability and Risk Declaration" with a
  confirmation checkbox; the "Continue to Payment" button stays
  disabled until it's checked and agreed. The attestation rides through
  as a new `medicalWaiverAgreed` field on `RegistrationFormValues`,
  validated server-side in `registerAction` (defense in depth, not just
  a disabled button) and written as its own column in the registrations
  Sheet via the existing `fields` spread in `recordPaidRegistration`.
- Registration form shows a dismissive-free banner at the top
  advertising the active early-bird discount and its 15 November 2026
  deadline, computed from the same flat `DISTANCE_PRICES` data as the
  per-distance fee note further down the form.
- `choose-distance.tsx` cards ("Choose Your Distance") now link their
  bottom Terrain/arrow row to the registration CTA (`REGISTRATION.href`)
  — previously decorative, non-interactive.
- `/routes/170` and `/routes/70` each get their own "Interactive Map"
  section (`RouteDetailMap`), built from that route's real GPX-derived
  path (`ROUTE_170_PATH`/`ROUTE_70_PATH`). "View Route Map" and the
  "View Start/Finish Area Map" links now jump to that in-page section
  (`#map`) instead of the `/routes` listing page; a new "Route Map"
  sub-nav entry was added alongside the existing ones.
- "Download GPX" on `/routes` (`course-overview.tsx`) now actually
  downloads both real GPX files (`GpxDownloadButton`, firing two
  staggered programmatic downloads) — previously a decorative button.
  The GPX source files live at `public/gpx/` so they're servable.
- `/routes/70`'s displayed distance changed from "70" to "94.5"
  throughout the page (nav label, hero, route description heading, body
  copy, start/cut-off/strava card text) to match its real 94.5km
  distance — the URL (`/routes/70`) is unchanged.
- Route detail pages' "Route Description" section now shows the same
  client-supplied Gran Fondo/Medio Fondo copy used on Home's "Choose
  Your Distance" cards, replacing the old two-paragraph turn-by-turn
  narrative (`routeDescParagraphs` → single `routeDescription` field).

### Changed
- The route-announcement view (title, Option B writeup, confirmed
  route's map) now also stays in place once `REGISTRATION_STATE`
  switches to `register` — previously only `starting_soon` showed it,
  and `register` would have reverted to a stale "Rider Vote · Closed"
  view (now deleted, having become unreachable once this merged in).
  Only the "Registration Opens" countdown block disappears once
  registration is actually open, since that state's `opensAt` is null.
- The "Routes" nav dropdown's disabled state is now derived from
  `registration.isOpen` (`nav-bar.tsx`) instead of a standalone
  hardcoded flag — it enables automatically the same moment
  `REGISTRATION_STATE` switches to `register`, no separate toggle to
  remember.
- `ROUTE_170_PATH` is now the real, confirmed Gran Fondo GPS track
  (same data as the former `ROUTE_VOTE_OPTION_B_PATH`) and `ROUTE_70_PATH`
  is now the real Medio Fondo GPS track — both used everywhere the
  "official" route map renders (Home's Atlantic Challenge section, the
  `/routes` page map, and the new per-route-detail maps above). The
  losing vote option's old hand-traced path was renamed
  `ROUTE_VOTE_OPTION_A_PATH` and kept only as vote-history data.
- Introduced a third `REGISTRATION_STATE` value, `starting_soon`, and
  made it the live state: every CTA site-wide now reads "Registration
  Starts Soon" and links to `#` (no real route yet). The route vote
  section (`route-vote-section.tsx`) keeps the "Route Announcement"
  title but now shows the vote outcome (Option B won, confirmed via
  `CONFIRMED_ROUTE_ID` in `route-vote/constants.ts`) — a short writeup,
  the confirmed route's map, and the existing countdown, narrowed to
  match "The Event" card's width below it. No CTA file needed
  touching — they already render `registration.href`/`registration.label`
  generically.
- `ROUTE_VOTE_OPTION_B_PATH` (`routes/constants.ts`) is now the real GPS
  track from the client-provided GPX file, simplified via
  Douglas-Peucker from 29,048 raw trackpoints down to 441, replacing
  the earlier hand-traced screenshot approximation.
- "Choose Your Distance" cards: the 170KM card now shows the confirmed
  route-vote winner's map image and the 94.5KM card shows its own route
  map (previously generic event photography); both image boxes switched
  from a cropped `object-cover` fill to `object-contain` on a branded
  background, since panoramic route-map screenshots were being cropped
  down to an unrecognizable sliver by the old photo-oriented treatment.
  Both cards' descriptions updated to client-supplied copy.
- Replaced per-distance registration pricing with one flat early-bird
  price (₦25,000, through 15 November 2026) and one flat standard
  price (₦35,000, from 16 November 2026) applied to both Medio Fondo
  and Gran Fondo (`register/constants.ts`'s `DISTANCE_PRICES`). Route
  detail pages' price callouts (`routes/constants.ts`) updated to
  match.
- Home's sponsor section (`sponsors-marquee.tsx`) no longer links to
  `/partners` ("Partnership Info") and no longer visually duplicates
  the single Lagos State Government logo — the scrolling marquee
  (which duplicated its track for a seamless loop, an artifact of
  having only one logo) was replaced with a single static logo card.
- Registration date moved to **13 October 2026** — the route vote
  reopened and every "Register" CTA reverted to "Pre-register Now",
  routed through a new, single `REGISTRATION` config
  (`src/features/base/lib/server/registration.ts`) resolved from the
  `REGISTRATION_STATE` env var (`pre-register` | `register`) instead of
  per-file literals. Client Components (nav bar, hero, event section,
  route sub-nav, the vote section) receive it as a `registration` prop
  from their nearest Server Component ancestor rather than reading the
  env var themselves — deliberately not `NEXT_PUBLIC_`-prefixed.
  Flipping that one env var and redeploying is now the whole switch;
  see `eko170_registration_state.md` for the full file map and the
  label/copy rules each CTA follows.
- "Which Route Should We Ride?" (`route-vote-section.tsx`) is
  interactive again (picker, vote form, map images) with a countdown to
  the 13 October date; it automatically falls back to a read-only
  "Voting is now closed" view once `REGISTRATION_STATE=register`, no
  separate flag to remember to flip. `submitVoteAction` rejects votes
  server-side on the same `REGISTRATION.isOpen` check. `CONFIRMED_ROUTE_ID`
  (`route-vote/constants.ts`, still `null`) remains prep-only for a
  future single-winner pass.
- Registration (`/register`) is gated behind a real payment, gateway-
  agnostic: `PAYMENT_GATEWAY` (`flutterwave` | `paystack`) selects the
  implementation (`src/features/base/lib/server/payment/`), each
  self-checking its required env vars before a rider reaches checkout.
  The form redirects to the active gateway's hosted checkout for the
  amount matching the chosen distance, now resolved via
  `resolveDistancePrice` (`register/constants.ts`) to support an
  optional early-bird price + end date per distance (see the flat
  early/late-bird pricing entry above for current values).
  Payment is verified server-to-server before anything is recorded —
  see Added, below. The form shows the resolved fee (and an early-bird
  note when one's active) and labels its submit button "Continue to
  Payment".
- Lagos State Government is now the sole sponsor shown on Home
  (`SponsorsMarquee`) — the rest of the former sponsor lineup is
  dropped from that section and the "Partners" row is removed entirely;
  moved out of `PARTNER_LOGOS` into `SPONSOR_LOGOS`
  (`src/features/base/home/constants.ts`). The "Sponsors & Partners"
  nav and footer links are hidden (not deleted — a new `hidden` field
  on `NavLink`) while the page itself stays reachable by URL.
- "Which Route Should We Ride?" option cards
  (`src/features/base/home/route-vote/components/route-vote-section.tsx`)
  now show the client's own route-map screenshots
  (`public/images/route-vote-option-a.png`/`-b.png`, via a new
  `mapImage` field on `RouteVoteOption`) instead of the live Leaflet
  embed, ahead of a confirmed route from the vote outcome.
- Swapped the "Thousands of Riders. One City." image
  (`src/features/base/home/components/feature-rows.tsx`'s
  `FeatureCommunity`) and Discover's "Nike Art Gallery" attraction card
  image (`src/features/base/discover/constants.ts`) to `CR2A3221.jpg`.
- Disabled the "Routes" nav item (desktop dropdown and mobile accordion,
  `src/features/base/navigation/components/nav-bar.tsx`,
  `mobile-nav.tsx`) since no route is confirmed yet — shown greyed out
  and non-interactive rather than removed, via a new `disabled` field on
  `NavLink` (`src/features/base/navigation/types.ts`).
- Home hero's "View Challenge Results" button now reads "View 2026
  Challenge Results" (`hero.tsx`, `hero-mobile.tsx`).
- Normalized the site contact email to `info@eko170.com`: fixed the
  volunteer form's `crew@eko170.com` mailto link
  (`src/features/base/volunteer/components/volunteer-form.tsx`) and the
  casing of the event stub's `contactEmail`
  (`src/features/base/event/stubs.ts`).
- Renamed "Full Ride"/"Half Ride" to "Gran Fondo"/"Medio Fondo"
  throughout the site (`EKO170 — Full Ride` → `EKO170 — Gran Fondo`,
  etc. across Home, About, Routes, Results, Register, and the route-vote
  widget), and changed the Medio Fondo's stated distance from 70KM to
  94.5KM in every label, stat, and dropdown option — e.g.
  `src/features/base/home/constants.ts` (`EVENT_CARDS`,
  `DISTANCE_STATS`, `DISTANCE_CARDS`), `src/features/base/routes/constants.ts`
  (`ROUTE_CATEGORY_CARDS`, `ROUTE_70_DETAIL`'s `distanceKm`/
  `introHeading`), `src/features/base/register/constants.ts`
  (`DISTANCE_OPTIONS`), `src/features/base/event/stubs.ts` (ticker
  facts). The `/routes/70` URL and the route's narrative prose (cutoff
  times, wave-timing descriptions, multi-sentence course descriptions)
  are intentionally unchanged — those need real route-planning input,
  not a label swap. `seed-vi-70` ("Victoria Island 70", a different,
  real seeding race) is also untouched.
- Moved the "Which Route Should We Ride?" rider-vote widget on Home to
  directly after the Hero section (was after the registration/event-card
  block).
- Removed the Atlantic Challenge and Seeding Events sections from Home
  per client feedback (`src/features/base/home/components/home-revamped.tsx`,
  `home-mobile-sections-revamped.tsx`) — both components are untouched
  and still available; Routes page keeps its own interactive map.
  Removed the now-dead "Seeding Events" entry from the Routes nav
  dropdown (`src/features/base/navigation/constants.ts`).
- Results page now explicitly labels the linked results as the 2026
  edition, with a note that 2027 results follow the event and a live
  stream is planned (`src/features/base/results/components/results-hero.tsx`,
  `results-cta.tsx`).
- Corrected three stale participation figures per organiser feedback:
  Partners page's "Riders Reached" stat
  (`src/features/base/partners/constants.ts`) from `5,000+` to `120+`
  (last year's actual rider count, also matches the current mockup);
  Community page's "Volunteers" stat
  (`src/features/base/community/constants.ts`) from `500+` to `60`;
  and Home's leftover "Expected Riders" badge
  (`src/features/base/home/components/feature-rows.tsx`, not on the
  currently-live Home but corrected for consistency) from `2,000+` to
  `250+`, matching the already-corrected Home figures stat.
- Replaced the site favicon (`src/app/favicon.ico`) with the new EKO170
  icon.
- The Instagram link in the footer's social icons
  (`src/features/base/event/stubs.ts`) now points at the real EKO170
  Instagram profile instead of a `#` placeholder.

### Added
- Payment gate for registration behind a `PaymentGateway` interface
  (`src/features/base/lib/types.ts`) with two implementations
  (`lib/server/payment/flutterwave.ts`, `paystack.ts`), selected by
  `PAYMENT_GATEWAY`: the registration form redirects to the active
  gateway's hosted checkout instead of recording directly. Each
  gateway's webhook (`src/app/api/webhooks/flutterwave/route.ts`,
  `.../paystack/route.ts`) is the sole writer for its own transactions
  — it re-verifies server-to-server (status normalized to `"successful"`
  for both gateways, currency, amount checked against the price
  snapshotted at checkout time, reference) before recording anything,
  and a read-only callback page (`/register/verify`) shows the rider a
  success or failure view regardless of which gateway ran. The
  registrations Sheet row now also carries `amountPaid`, `currency`,
  `gateway`, and `gatewayRef` (for reconciliation) alongside the
  existing form fields.
- Early-bird pricing support: `DISTANCE_PRICES`
  (`register/constants.ts`) can carry an optional `earlyBird` price +
  end date per distance, resolved by `resolveDistancePrice` (falls back
  to the standard price once the deadline passes). The amount actually
  charged is snapshotted at checkout initiation and that's what
  verification checks against — not re-resolved from "now" — so a
  payment that started before the deadline isn't wrongly rejected if
  verification happens after it. No early-bird configured yet for
  either distance.
- Resend-based confirmation email
  (`src/features/base/lib/server/email-client.ts`) sent once payment is
  verified — multipart HTML/text, reply-to address configurable via
  `EMAIL_REPLY_TO` (kept independent of `EMAIL_FROM`'s sending domain,
  since the two don't have to match). Scoped as a one-time transactional
  receipt (no unsubscribe link — there's nothing to unsubscribe from; a
  broader marketing-list use case would need separate infrastructure).
- `GOOGLE_SHEETS_WEBHOOK_URL_DEPLOYMENT_ID` documented in `.env.example`,
  alongside the existing `GOOGLE_SHEETS_WEBHOOK_URL`.
- New Home page design (`HomeRevamped`,
  `src/features/base/home/components/home-revamped.tsx`), swapped in at
  `/` in place of the previous Home. The previous Home is kept intact and
  swappable back in (`HomeCurrent`, same directory) rather than edited in
  place, per explicit instruction — every section component is reused
  unchanged except for the one new addition below.
- Rider route-vote widget on Home ("Which Route Should We Ride?",
  `src/features/base/home/route-vote/`) — riders pick between two
  candidate 170KM courses (Ikorodu/Imota Loop vs. Lekki–Epe Corridor),
  each previewed on its own live map, then optionally cast a vote
  (name/email/distance/reason) that posts to the `route-votes` Sheet tab.
  Vote state persists per-browser via `localStorage`, not a server-side
  duplicate check — documented as a known limitation, not a guarantee.
- "Become a Partner" form as its own route (`/partners/apply`,
  `src/features/base/partners/apply/`) — organisation details plus a
  partnership-type dropdown (Sponsorship/In-Kind/Media/Community/Other)
  covering both "partner" and "sponsor" enquiries in one form. Linked
  from a new "Become a Partner" nav entry and from `PartnersCta`'s button
  (previously a `mailto:` link).
- Volunteer sign-up as its own route (`/volunteer`,
  `src/features/base/volunteer/`). Linked from a new "Volunteer" nav
  entry and from Community's `VolunteersSection` button (previously
  pointed at the registration page by mistake).
- Real interactive route maps (Leaflet, via `RouteMapEmbed`,
  `src/features/base/lib/components/`) replacing the "Interactive route
  map coming soon" placeholder on Home's Atlantic Challenge section and
  the generic OpenStreetMap city-overview iframe on the Routes page —
  both now plot the actual 170KM course. Route polyline data
  (`ROUTE_170_PATH`/`ROUTE_70_PATH`/`ROUTE_VOTE_OPTION_B_PATH`,
  `src/features/base/routes/constants.ts`) is a visual approximation
  traced from rider-supplied route screenshots against known Lagos
  geography, not GPS survey data.
- Google Sheets submission for all four forms (registration, partner,
  volunteer, route-vote) via a single Apps Script Web App
  (`scripts/google-apps-script.gs`) that the site POSTs to
  (`src/features/base/lib/server/sheets-client.ts`,
  `GOOGLE_SHEETS_WEBHOOK_URL` env var). Each form type writes to its own
  predictably-named sheet tab (`registrations`/`partners`/`volunteers`/
  `route-votes`), auto-created on first submission.

### Removed
- Removed `DSC_2129.jpg`, `sm-DSC_2129.jpg`, and `DSC_2160.jpg` from
  `public/images/` and from the gallery grid
  (`src/features/base/gallery/constants.ts`'s "on-the-road" category,
  `GALLERY_TOTAL_PHOTOS` 46→44 in `src/features/base/home/constants.ts`)
  per client request; both non-gallery reuses of these photos were
  replaced rather than left dangling (see Changed, above).
- Removed the "Results" link from `EventCardSection`'s register grid
  (Home's card following the "Which Route Should We Ride?" section) — it
  was replaced by the single "Pre-register Now" button described above;
  the Results page itself is unaffected and still reachable from the
  Home hero and nav.

### Fixed
- Nav bar's Routes dropdown still showed "EKO 70" for the Medio Fondo
  link after that page's displayed distance changed to 94.5 — missed
  because the label was a separate hardcoded string in
  `navigation/constants.ts` rather than reading `ROUTE_70_DETAIL`'s own
  `navLabel`. Both dropdown entries now read `navLabel` directly off
  `ROUTE_170_DETAIL`/`ROUTE_70_DETAIL`, so they can't drift again.
- Registration form's early-bird note (`registration-form.tsx`) showed
  the wrong last eligible day — `endsAt` is the cutoff moment
  (midnight starting the next day), so rendering it directly showed
  "ends 16 November 2026" instead of the 15th. Now subtracts a day
  before formatting, so it reads the actual last day the early-bird
  price applies.
- Route detail pages (`/routes/170`, `/routes/70`) were missing the
  mockup's closing "Ready to Ride the Route? / Register Now" CTA
  entirely after the FAQ section — added as a new `RouteClosingCta`.
- Site footer was missing a "Home" link (mockup has 5 items under "The
  Event", we had 4) and "Rider Information"/"Spectators" pointed at
  `/#riders`/`/#spectators` anchors that don't exist — "Rider
  Information" now points at `/routes` and "Spectators" at `/discover`,
  matching the mockup's actual handlers.
- Registration form was missing the mockup's "Not Riding?" cross-links —
  added "Volunteer Instead" (`/volunteer`) and "Become a Partner"
  (`/partners/apply`) buttons after the submit button, matching the
  mockup's `goVolunteer`/`goPartnerForm` handlers exactly.
- Routes nav dropdown was missing a "Seeding Events" entry (mockup's
  `goSeeding`) — added, linking to `/#seeding`.
- Home's `FeatureCommunity` "Learn About the Event" button linked to
  `/community`; the mockup's own handler for that exact button
  (`goAbout`) points at `/about` — corrected.
- Home's section order after the revamp was wrong — `SeedingEvents` was
  appearing before `AboutEko` because the new order was never actually
  re-derived from the mockup, just copied from the old page with the
  vote widget inserted. Re-derived from the mockup's real id sequence and
  dropped `FeatureRoute`, which has no counterpart in the new design.
- The "register" merged card (Full/Half ride entries, stats grid,
  registration-open box, countdown) was still rendering via the old
  `EventBar`/`DistanceBar`/`RegistrationBanner`/`CountdownSection`/
  `EventGroupMobile` components, none of which matched this mockup
  revision's styling (green pill buttons instead of white grid-divided
  buttons, solid-green registration box instead of the dark yellow-glass
  treatment, D/H/M/S-suffixed countdown instead of plain colon-separated
  numbers). Replaced with a new `EventCardSection` for `HomeRevamped`
  only — the old components are untouched and still power `HomeCurrent`.
- Global `TopBar`/`Countdown` had the date and countdown swapped (mockup
  shows countdown first) and used a teal-to-yellow gradient background
  instead of the mockup's solid `#0b1f25`.
- Route map polyline color was green, changed to red to match the
  reference route screenshots; waypoints re-derived more carefully by
  reading place labels directly off the screenshots.
- Home's "Expected Participants" figure was showing a stale `2,000+`;
  corrected to `250+` per the current mockup.
- `useActionState`'s dispatch was being called outside a `startTransition`
  in every form on the site (Register, and now Partner/Volunteer/Vote),
  which React flags as breaking reliable `isPending` state. Wrapped each
  form's submit handler in `startTransition`.
- Dedicated mobile layout for the Register page
  (`src/app/(base)/(content)/register/page.tsx`), verified against the
  mobile mockup via the same `getComputedStyle` DOM diff used for every
  other page (see the Home entry below for the method). No new
  components — `RegisterHero` drops its desktop photo for a solid
  `bg-brand-teal` on mobile (`sm:` restores the photo and
  `brand-teal-deep` background) and gains a subtitle line
  ("Sunday, 10 January 2027 · Eko Atlantic City, Lagos · Road · 170KM /
  70KM.") the mockup shows but the page was missing; `RegistrationForm`
  drops its white bordered card for a flat `bg-brand-cream` block that
  sits directly on the page background on mobile, matching the mockup's
  numbers exactly (padding `32px/20px/44px/20px`), restoring the white
  card at `sm:`. Fixing the form's wrapper also surfaced a real instance
  of the documented `body`-is-`flex-flex-col` bug (see
  [[eko170-design-system]]): once the wrapper's own horizontal padding
  was removed, its `mx-auto max-w-[920px]` collapsed to its content's
  max-content width instead of filling the viewport, because it had no
  `w-full` alongside `mx-auto max-w-[...]` as a direct flex child of
  `body` — added `w-full` to fix, same class of bug as the earlier
  `GalleryGrid` fix that first documented this pattern.
- Dedicated mobile layout for the Discover page
  (`src/app/(base)/(content)/discover/page.tsx`), verified against the
  mobile mockup via the same `getComputedStyle` DOM diff used for every
  prior page (see the Home page entry below for the method). No new
  components needed — every fix was a responsive-class correction on
  existing components. `DiscoverHero` drops its photo, gradient overlay,
  and decorative ring for a solid `bg-brand-teal` (was `brand-teal-deep`
  with a photo) below `sm:`, adding the same subtle diagonal-stripe
  texture used on About's mobile hero; `CityIntro` hides its photo below
  `lg:` and corrects its card margin/padding to the mockup's exact
  numbers (`mx-3`, `pad 40/20/44/20`); `AttractionsSection`/
  `HotelsSection`/`RestaurantsSection`/`RaceWeekendTimeline`/
  `DiscoverCta` needed the same margin/padding correction only, no color
  or photo changes; `TransportSection` additionally corrected from
  `bg-brand-teal-deep` to `bg-brand-teal` below `sm:` to match the
  mockup. Verified zero discrepancies across all sections including the
  footer.
- Mobile style-consistency pass for the Results page
  (`src/app/(base)/(content)/results/page.tsx`) — the last page in the
  responsiveness pass. Unlike every other page, this one was **not**
  diffed against the mobile mockup: the mockup's "Results" nav
  destination shows a completely different feature (tabs, filter pills,
  a native sortable 95-row results table), which was already scoped out
  as a separate future integration with FinishTime.co.za, not a layout
  fix (see the Routes entry below for the same exclusion). Instead this
  applies the conventions every other page converged on, by judgment
  rather than a pixel diff: `ResultsHero` had no explicit background at
  all (silently inheriting the page's cream — the same latent bug found
  on Gallery's and Community's heroes), now set explicitly to
  `bg-brand-cream` since its dark-on-light text colors were already
  designed for a light background, unlike the photo-dropping dark heroes
  on other pages. `ResultCategories` (a stat-card-style section) went
  edge-to-edge on mobile like the equivalent sections on other pages;
  `ResultsCta` and `RegisterCta` (both gradient/solid CTA banners with no
  photo to drop) kept the `mx-3` card treatment used by every other CTA
  banner (`CtaBanner`, `PartnersCta`, `CommunityCta`), just with
  corrected padding. All four components restore their original desktop
  values at `sm:`, unchanged.
- Dedicated mobile layout for the Community page
  (`src/app/(base)/(content)/community/page.tsx`), verified against the
  mobile mockup via the same `getComputedStyle` DOM diff used for every
  prior page (see the Home entry below for the method). No new components
  needed — every fix was a responsive-class correction on the existing
  8 section components, matching Routes' pattern of "same structure, just
  wrong colors/margins/photo-visibility on mobile." `CommunityHero`
  corrected from `bg-brand-teal-deep` to `bg-brand-teal` and drops its
  background photo entirely below `sm:` (the mockup has no `<img>` there
  at all, just the solid color); `CommunityStats` kept its color but went
  edge-to-edge; `VolunteersSection`, `CyclingClubs`, `CharityCauses`,
  `SustainabilitySection`, `LegacySection`, `CommunityCta` all had their
  card margin corrected from `mx-4` to `mx-3` and padding tightened to the
  mockup's exact numbers (`px-5 pt-10 pb-11`, restored to desktop's values
  at `sm:`); `SustainabilitySection` additionally corrected
  `brand-teal-deep`→`brand-teal` and `LegacySection` corrected
  `bg-white`→`bg-brand-cream`; `VolunteersSection` and `LegacySection` both
  hide their desktop photo below `lg:`, matching the same drop-the-photo
  pattern seen on every page so far (Home's `FeatureRoute`, About's
  `Legacy`/`CtaBanner`, Routes' several detail sections).
- Dedicated mobile layout for the Partners page
  (`src/app/(base)/(content)/partners/page.tsx`), verified against the
  mobile mockup via the same `getComputedStyle` DOM diff used for the
  prior pages — zero discrepancies. No new components needed, only
  responsive-class corrections on existing ones. `PartnersHero` drops
  its photo for a solid `bg-brand-teal` on mobile (was `brand-teal-deep`
  with a photo); `PartnersStats` corrected padding to the mockup's exact
  numbers; `HeadlinePartners` gained the card treatment it was missing
  entirely on mobile (`mx-3 rounded-[22px] bg-white`, desktop keeps its
  original borderless full-width layout at `sm:`); `PartnersSponsors`
  corrected `bg-white`→`bg-brand-cream` and `PartnersGovernment`
  corrected the opposite, `bg-brand-cream`→`bg-white` — the two had each
  other's mobile background; `PartnersWhy` corrected
  `brand-teal-deep`→`brand-teal`; `PartnersCta` had its card margin and
  padding tightened to the mockup's values. All six card sections'
  margin corrected from `mx-4` to `mx-3` on mobile, restored to `mx-4`
  at `sm:`.
- Dedicated mobile layout for the Gallery page
  (`src/app/(base)/(content)/gallery/page.tsx`), verified against the
  mobile mockup via the same `getComputedStyle` DOM diff used for the
  prior pages — zero discrepancies. No new components needed.
  `GalleryHero` had no background of its own (inherited the page's cream
  background at every width) but the mockup wants a solid `bg-brand-teal`
  block with light-on-dark text on mobile, matching the same pattern as
  `AboutHero`/`RoutesHero`; restored to its original transparent/dark-text
  treatment at `sm:`. `GalleryGrid` similarly gains a `bg-white`
  edge-to-edge wrapper on mobile (also inherited cream before), transparent
  again at `sm:`. `GalleryCta` only needed the now-familiar card-margin
  correction (`mx-4`→`mx-3`, padding to the mockup's exact numbers).
- Dedicated mobile layout for the Routes pages (`/routes` overview and the
  shared `RouteDetail` component behind `/routes/170`/`/routes/70`),
  verified against the mobile mockup via the same `getComputedStyle` DOM
  diff used for Home and About — see those entries below for the method.
  No new components needed; every fix was a responsive-class correction on
  existing components since the mockup's Routes design reuses the same
  edge-to-edge/card patterns established elsewhere, just applied to
  different sections than Home or About. On `/routes`: `RoutesHero` drops
  its photo for a solid `bg-brand-teal` (was `brand-teal-deep` with a
  photo), `CourseOverview` gained a `bg-white` wrapper it didn't have
  before, `RouteCategories` corrected from `bg-brand-cream` to `bg-white`
  and dropped its card margin, `RouteSupport` gained a mobile-only
  `bg-brand-cream` card (it had no wrapper at all before), `RouteMap`
  dropped its card margin for edge-to-edge. On the shared route-detail
  components: `RouteDetailHero` drops its photo for solid `bg-brand-teal`;
  `RouteIntroduction`/`RouteMoreAbout` corrected from `brand-teal-deep` to
  `brand-teal`; `RouteDescription`/`RouteStart`/`RouteFinish` drop their
  photos below `lg:`, `RouteStart` also corrected from `bg-white` to
  `bg-brand-cream`; `RouteFaqs`'s outer wrapper corrected from
  `bg-brand-yellow` to `bg-brand-cream` (its inner white question card is
  unchanged); `RouteEntries`/`RouteMoreAbout`/`RouteFaqs` margins
  corrected to the mockup's exact numbers. Verified separately for
  `/routes/170` and `/routes/70` since they share one component with
  different data — both matched with zero discrepancies. Two known gaps
  intentionally left unaddressed rather than guessed at: the mockup's
  merged "Routes" nav view shows a horizontal stat-strip
  (170KM/70KM/Roads-Fully-Closed) and a final "Ready to Ride the Route?"
  CTA that don't correspond to any existing component or constant in the
  codebase — added only once real content/data exists for them, not
  invented here.
- Dedicated mobile layout for the About page
  (`src/app/(base)/(content)/about/page.tsx`), built and verified against
  the mobile mockup via a `getComputedStyle` DOM diff (see the Home page
  entry below for the method) rather than a screenshot pass alone. Two new
  mobile-only components for the sections whose mobile design drops the
  desktop photo entirely for a solid color: `AboutHeroMobile`
  (`features/base/about/components/about-hero-mobile.tsx`) replaces the
  photo-background hero with a solid `bg-brand-teal` block (plus a subtle
  diagonal stripe texture) and merges the stat strip into the same
  component; `AboutIntroMobile` (`about-intro-mobile.tsx`) merges
  `PullQuote` and `VisionMission` into one continuous `bg-brand-teal`
  block with light-on-dark text, matching the mockup's single-background
  section (desktop keeps both as separate light/dark cards, unchanged).
  `FourCs`, `Legacy`, and `CtaBanner` needed no new components — their
  card margin/padding now matches the mockup's exact numbers (`mx-3`,
  `px-5 pt-11 pb-12`, restored to desktop's values at `sm:`), and `Legacy`
  /`CtaBanner` hide their desktop photo behind `hidden lg:block`/
  `hidden sm:block` to match the mockup, `CtaBanner` swapping in the same
  brand gradient `Newsletter` already uses when the photo is hidden.
- Dedicated mobile layout for the Home page (`src/app/(base)/page.tsx`),
  built to match the mobile design mockup (`docs/EKO170 Mobile
  (standalone).html`) rather than just reflowing the desktop grid. The
  page now renders two section trees gated by `lg:` — `hidden lg:contents`
  for the existing desktop order/components, `contents lg:hidden` for a
  new `HomeMobileSections` composition
  (`features/base/home/components/home-mobile-sections.tsx`) — since the
  mockup's section order differs from desktop's (registration banner and
  countdown move up, seeding events/figures move down, sponsors/moments
  swap) and can't be reached with breakpoint classes alone. Four sections
  needed genuinely different mobile markup, so they get dedicated
  components read by the mobile tree only: `EventBarMobile` (compact
  ride cards with a big distance number, shared side-by-side "Enter the
  Full/Half Ride" buttons and a single "Results" link, replacing the
  desktop 4-cell-per-card stack), `SeedingEventsMobile` (horizontal-scroll
  carousel of compact cards instead of a `min-h-[280px]` vertical stack),
  `AtlanticChallengeMobile` (reorders to paragraph → map → stats →
  highlights → buttons, which the desktop 2-column split can't express),
  and `MomentsInMotionMobile` (reorders to paragraph → video → buttons,
  and turns the photo strip into a horizontal-scroll carousel). Everything
  else got smaller in-place responsive fixes instead of a new component:
  `CountdownSection`'s four tiles now shrink to fit one row below `sm:`
  instead of wrapping to 2×2; `AboutEko`'s traffic-closure callout had a
  `min-w-70` that clipped its paragraph at mobile widths, now relaxed
  below `sm:`; `ChooseDistance` and `SponsorsMarquee` both had their
  eyebrow label + CTA button drop to separate lines on mobile, now paired
  on one row with the heading below; `FeatureCommunity`'s image/text order
  no longer flips only below `lg:` (image is first at every width, not
  just desktop); `FeatureRoute` swaps its photo+badge for a plain inline
  "2,000+ Expected Riders" stat below `lg:`, matching the mockup instead
  of keeping the desktop image; `Newsletter`'s `Subscribe` button now
  matches the email input's width below `sm:` instead of shrinking to
  content width.
- Register page (`src/app/(base)/(content)/register/page.tsx`), the
  last page in the build order — every "Register Now" CTA site-wide now
  resolves to a real page. Built under `features/base/register/`:
  `RegisterHero`, `RegistrationForm` (17-field form across Personal
  Information, Cycling Affiliation, Identification, Medical Insurance,
  and Emergency Contact sections), `RegistrationSuccess`. This is the
  project's first real mutation — every other page has been read-only —
  and the first use of the "Next.js fullstack" primary form path from
  the global spec: form (`useForm` from `react-hook-form`, newly
  installed) → `useActionState` → Server Action (`register/server/
  actions.ts`) → `RegisterService.submitRegistration` (`register/
  server/service.ts`, stub-shaped, generates an `EKO170-XXXXXX` ref
  code) → action → form. React Hook Form owns client-side field
  registration/validation (required fields, email pattern) with inline
  error display; `handleSubmit` calls the `useActionState` dispatch
  function directly with the validated values object once client rules
  pass, and the Server Action re-validates the same rules server-side
  as defense in depth, echoing back submitted values on error so the
  form can restore them. Introduces the project-wide `ActionResponse<T>`
  discriminated-union type (`src/lib/types.ts`) for any future Server
  Action to reuse. Submission status is surfaced via shadcn's `sonner`
  toast component (newly installed, along with `input` and `label`),
  mounted once as a global `<Toaster />` in the root layout — success
  shows the generated reference code, server-side validation failure
  shows an error toast alongside RHF's inline field errors.
- Discover page (`src/app/(base)/(content)/discover/page.tsx`), built
  from `docs/resources/Discover.dc.html` under
  `features/base/discover/`: `DiscoverHero`, `CityIntro`,
  `AttractionsSection` (`id="attractions"`, image grid with category
  badges), `HotelsSection` (`id="hotels"`), `RestaurantsSection`
  (`id="restaurants"`), `TransportSection` (`id="transport"`),
  `RaceWeekendTimeline` (Fri/Sat/Sun vertical timeline), `DiscoverCta`.
  Reuses one `DiscoverCard` type across the Hotels/Restaurants/Transport
  grids, same precedent as `CommunityCard`.
- Results page (`src/app/(base)/(content)/results/page.tsx`), built from
  `docs/resources/Results.dc.html` under `features/base/results/`:
  `ResultsHero`, `ResultCategories` (Full Ride/Half Ride cards),
  `ResultsCta`, `RegisterCta`. Deliberately does not reproduce the
  source's hardcoded 95-row results table or numeric stats — that data
  turned out to be real 2026 EKO170 results copied into the static
  design mockup, not placeholder content, and reproducing it here would
  misrepresent it as live data we're not actually pulling. finishtime.co
  .za has no public API and no iframe embedding (`x-frame-options:
  SAMEORIGIN` on their results pages, which also sit behind a Cloudflare
  bot challenge for automated requests — confirmed via `curl`/WebFetch,
  matching how the real eko170.com production site does it: a plain
  "View Official Results" link that opens `results.finishtime.co.za`
  directly in a new tab). `ResultsInfo.resultsUrl` (the one genuinely
  admin-editable value on this page — swapped to the 2027 event's URL
  once it's timed) goes through the full RCC pipeline (`stubs.ts` →
  `server/service.ts` → `app/api/v1/results/route.ts` → `dal.ts` →
  `hooks/use-results.ts`), mirroring `features/base/event/` exactly.
- Community page (`src/app/(base)/(content)/community/page.tsx`), built
  from `docs/resources/Community.dc.html` under
  `features/base/community/`: `CommunityHero`, `CommunityStats` (4-stat
  bar), `VolunteersSection` (`id="volunteers"`), `CyclingClubs` (`id=
  "clubs"`), `CharityCauses` (`id="charity"`), `SustainabilitySection`
  (`id="sustainability"`), `LegacySection` (`id="legacy"`, text-left/
  image-right — the opposite column order from About's `Legacy`, per
  source), `CommunityCta`. Both CTAs link `REGISTER_HREF`. Reuses one
  `CommunityCard` type across the three 3-card grid sections (Clubs,
  Charity, Sustainability), same shape as `WhyPartnerCard`.
- Partners page (`src/app/(base)/(content)/partners/page.tsx`), built
  from `docs/resources/Partners.dc.html` under `features/base/partners/`:
  `PartnersHero`, `PartnersStats` (4-stat bar), `HeadlinePartners`
  (Title/Presenting Partner cards), `PartnersSponsors` (5-logo commercial
  grid, `id="sponsors"`), `PartnersGovernment` (4-logo grid, `id=
  "government"`), `PartnersWhy` ("Why Partner With Us" 3-card grid),
  `PartnersCta` (`mailto:partners@eko170.com` — the first page whose CTA
  is an email link rather than `/register`). Defines its own Commercial/
  Government logo split (`COMMERCIAL_PARTNER_LOGOS`/`GOVERNMENT_PARTNER_
  LOGOS`) rather than reusing Home's `SPONSOR_LOGOS`/`PARTNER_LOGOS`,
  since those are just a mixed decorative marquee order that doesn't match
  this page's real categorization (e.g. Dynastar is commercial here, not
  government). Reuses the `SponsorLogo` type from `features/base/lib/
  types.ts`.
- Gallery page (`src/app/(base)/(content)/gallery/page.tsx`), built from
  `docs/resources/Gallery.dc.html` under `features/base/gallery/`:
  `GalleryHero`, `GalleryGrid` (4 photo categories — Start Line, On the
  Road, Finish & Podium, Race Village — 46 photos total, hover zoom,
  click-to-open), `Lightbox` (full-screen overlay via `motion/react`'s
  `AnimatePresence`, closes on Escape or click-outside), `GalleryCta`.
  Reuses the existing `GalleryPhoto` type from `features/base/lib/types.ts`.
  Corrected `GALLERY_TOTAL_PHOTOS` in `home/constants.ts` from 18 to 46 to
  match the real page.
- Routes pages: overview at `/routes` and shared distance-detail template
  at `/routes/170` and `/routes/70`, built from `docs/resources/Route.dc
  .html`, `Route170.dc.html`, and `Route70.dc.html` under
  `features/base/routes/`. Overview: `RoutesHero`, `CourseOverview`,
  `RouteCategories`, `RouteSupport`, `RouteMap` (real OpenStreetMap embed,
  `id="map"`). Distance pages share one `RouteDetail` template
  parameterized by a `RouteDetailData` object (`ROUTE_170_DETAIL`/
  `ROUTE_70_DETAIL` in `routes/constants.ts`) — hero, sticky sub-nav with
  scroll-spy active-section highlighting (`RouteSubNav`, `use-scroll-spy
  .ts`), race entries/pricing, introduction, route description, start,
  finish, "more about" cards, and an FAQ accordion (shadcn `Accordion`,
  newly installed). `ROUTE_STATS`/`ROUTE_HIGHLIGHTS` moved from
  `features/base/home/constants.ts` into `routes/constants.ts` since both
  Home's `AtlanticChallenge` teaser and the Routes overview need the same
  course data. All CTAs across these pages point at `/register` (not yet
  built) rather than the source's in-page anchor, since Register hasn't
  been reached in the build order yet.
- New `(base)/(content)/` route group with its own `layout.tsx` that
  renders the marquee `Ticker` once, ahead of `{children}`, for every
  "content" page (About, Routes, and future pages) — matching how the
  source design places the ticker above each such page's hero. Home stays
  outside this group since its hero renders before the ticker, not after.
- `@tanstack/react-query` and `@tanstack/react-query-devtools`, wired up via
  `src/components/providers/query-provider.tsx` (SSR-safe per-request
  `QueryClient`, devtools mounted only in development) and mounted in
  `src/app/layout.tsx`.
- shadcn/ui (`base-nova` style, Tailwind v4, `@base-ui/react` primitives) via
  `pnpm dlx shadcn@latest init`, adding `components.json`,
  `src/lib/utils.ts`, and `src/components/ui/button.tsx`.
- Brand design tokens in `src/app/globals.css`: `--brand-green` (#2f9e44),
  `--brand-yellow` (#f2d024), `--brand-teal` (#0f3a44), `--brand-teal-deep`
  (#10262e), `--brand-cream` (#f5f4ea), `--brand-cream-border` (#ecebdd),
  exposed as Tailwind utilities (`bg-brand-green`, `text-brand-yellow`, etc.)
  and mapped onto shadcn's semantic tokens (`--background`, `--primary`,
  `--accent`, `--border`, `--ring`) to match the EKO170 design reference in
  `docs/resources/`.
- Barlow Condensed, DM Sans, and DM Mono via `next/font/google` in
  `src/app/layout.tsx`, replacing the default Geist fonts; wired to
  `--font-heading`, `--font-sans`, and `--font-mono` respectively.
- Site-wide shared shell: `src/features/base/components/site-header.tsx`
  (topbar + navbar + spacer), `site-footer.tsx`, and `scroll-to-top.tsx`,
  mounted in a new `src/app/(base)/layout.tsx` route group wrapping the
  home page (`src/app/(base)/page.tsx`, moved from `src/app/page.tsx`).
  Root `src/app/layout.tsx` stays limited to html/body/fonts/QueryProvider.
- `features/base/navigation/`: `PRIMARY_NAV`, `FOOTER_NAV`, and
  `REGISTER_HREF` as plain constants (internal routing, not admin content)
  consumed by `nav-bar.tsx` (hide-on-scroll, active-route highlighting,
  dropdown, magnetic Register CTA) and `mobile-nav.tsx` (shadcn `Sheet`,
  since the source design has no responsive breakpoints at all).
- `features/base/event/`: admin-editable event data (event date, ticker
  facts, contact/socials) on the full RCC pipeline — `stubs.ts` →
  `server/service.ts` (server-only) → `app/api/v1/event/route.ts` →
  `dal.ts` (axios, not server-only) → `hooks/use-event.ts`
  (`useGetEventDetails`, query key in `constants.ts`). Powers
  `top-bar.tsx`, `ticker.tsx` (CSS marquee, `--animate-marquee` in
  `globals.css`), and the footer's contact/social row.
- `features/base/event/hooks/use-countdown.ts` + `components/countdown.tsx`:
  live countdown to the event's DB-configurable date, ticking client-side
  via a render-derived value (not synced into state) to avoid cascading
  setState-in-effect renders.
- `src/hooks/use-magnetic-hover.ts`: generic magnetic-hover motion values,
  used by the Register CTA.
- `src/lib/constants.ts` (`API_V1_BASE_PATH`) and `src/lib/http-client.ts`
  (browser-only axios instance) — framework infra, not feature-specific.
- `motion`, `axios`, `@tabler/icons-react` (brand/social icons —
  `lucide-react` v1 no longer ships them), `server-only`, and the shadcn
  `Sheet` component.
- Home page (`src/app/(base)/page.tsx`), built from `docs/resources/Eko170
  Hero.dc.html` under `features/base/home/components/`: `Hero` (video
  Ken Burns background, scoped `SplashLoader` with real asset-preload
  progress, magnetic Register CTA), `EventBar`, `DistanceBar`,
  `CountdownSection`, `SeedingEvents`, `RegistrationBanner`, `Figures`
  (scroll-triggered count-up via `src/hooks/use-count-up.ts`),
  `AboutEko`, `ChooseDistance`, `AtlanticChallenge` (route map is a
  placeholder — no real map integration yet), `FeatureRoute`/
  `FeatureCommunity`, `SponsorsMarquee`, `MomentsInMotion` (gallery
  teaser), and `Newsletter` (presentational only — no subscriber backend
  yet). Cross-page content (sponsor/partner logos, seeding events,
  gallery photos) is hardcoded in `features/base/home/constants.ts` for
  now; it'll move into its own feature (stub/service/dal) when the
  Partners/Gallery pages are built.
- `src/components/motion/reveal.tsx`: `Reveal`/`RevealGroup`/`RevealItem`
  scroll-reveal wrappers around Framer Motion's `whileInView`, replacing
  the source's custom `IntersectionObserver` reveal system.
- Shared content types (`RouteStat`, `FigureStat`, `SponsorLogo`,
  `GalleryPhoto`) elevated to `features/base/lib/types.ts` since future
  Partners/Gallery/Results features will reuse them, rather than living
  in `features/base/home/types.ts`.
- Copied `hero-bg.mp4`, 10 event photos, and 14 sponsor/partner logos
  into `public/` (source references `logo-*.png`; actual shipped files
  are `logo-*-sm.jpg`, mapped accordingly).
- About page (`src/app/(base)/about/page.tsx`), built from
  `docs/resources/About.dc.html` under `features/base/about/components/`:
  `AboutHero` (full-bleed image hero with stat bar), `PullQuote`,
  `VisionMission` (two-column Vision/Mission on a dark teal panel),
  `FourCs` (Challenge/Culture/Community/Change card grid), `Legacy`
  (image + "Ride to School" badge + bullet list), and `CtaBanner`. All
  copy is fixed marketing content in `features/base/about/constants.ts` —
  no admin/DB backing needed for this page.

### Changed
- `next.config.ts` now sets `output: "standalone"` so the app can be
  deployed as a minimal Docker/VPS build in addition to Vercel.
- `eslint.config.mjs` excludes `docs/**` (vendored design-export HTML/JS,
  already gitignored) from linting.
- `src/app/layout.tsx` metadata title/description updated from the
  create-next-app defaults to EKO170's actual name and description.
- `src/app/layout.tsx` root `<html>` now has `scroll-smooth`, matching the
  source design's global smooth-scroll behavior — needed for the Routes
  sub-nav's anchor jumps and any other in-page `#anchor` link.

### Fixed
- Home page's mobile layout (added above) still didn't visually match the
  mobile mockup: the Hero used the same near-full-viewport-height,
  vertically-centered box as desktop (`h-[calc(100vh-32px)]
  min-h-[760px]` with `items-center`), leaving a large empty gap before
  any text appeared on a phone screen, and every section kept desktop's
  floating rounded-card treatment (`mx-4 rounded-[22px]`) instead of the
  mockup's edge-to-edge mobile sections. Root-caused this time by loading
  the mockup in a real browser and reading its actual rendered DOM
  (`getComputedStyle` on each top-level section — background color,
  padding, border-radius, x-position) rather than eyeballing screenshots,
  then diffing the same extraction against the live site. Added
  `HeroMobile` (`features/base/home/components/hero-mobile.tsx`) with
  content starting right below the nav instead of vertically centered.
  Confirmed the mockup treats `EventBar`+`DistanceBar`+
  `RegistrationBanner`+`CountdownSection` as one continuous edge-to-edge
  block (not four separate cards) — merged into a new `EventGroupMobile`
  (`event-group-mobile.tsx`), replacing the now-deleted
  `event-bar-mobile.tsx`. Stripped the `mx-4`/`rounded-[22px]` card
  treatment to edge-to-edge (`sm:` still restores it for desktop) from
  every other Home section, `Ticker`, and `SiteFooter`. Also corrected
  two real background-color mismatches the DOM diff caught: `Figures`
  and `SiteFooter` use a darker `#0b1f25` on mobile, not `brand-teal`;
  `FeatureRoute` (`feature-rows.tsx`) uses a dark `brand-teal` background
  with white/yellow text on mobile, not the white background it and
  desktop share — plus `ChooseDistance`'s mobile background is
  `brand-cream`, not white.
- Mobile responsiveness pass across the site, guided by a mobile design
  mockup (`docs/EKO170 Mobile (standalone).html`) covering every built
  page. `MobileNav` (`features/base/navigation/components/
  mobile-nav.tsx`) rebuilt to match: full-bleed dark `Sheet` panel
  (`bg-brand-teal-deep`) instead of the previous light theme, with the
  "Routes" entry now a collapsed shadcn `Accordion` instead of
  always-expanded children — surfaced and fixed a latent Base UI warning
  in the process (`SheetClose` rendering a `<Link>` needs
  `nativeButton={false}`, since it defaults to expecting a real
  `<button>`). `SiteFooter`'s link-group grid
  (`features/base/components/site-footer.tsx`) collapsed to a single
  column below the `sm:` breakpoint, stacking the brand block on top of
  "The Event"/"Discover" instead of keeping those two side-by-side;
  restructured so the brand block stacks alone on mobile while the two
  `FOOTER_NAV` groups stay in an unconditional 2-column row (`sm:contents`
  releases them into the existing 3-column desktop grid at `sm:` and up).
  Two spacing polish fixes: `RouteSubNav`'s sticky pill nav
  (`features/base/routes/components/route-sub-nav.tsx`) had an
  unconditional `mx-10` cramping the horizontal-scroll row on narrow
  phones (`mx-4 sm:mx-10`); `RegistrationForm`'s form card
  (`features/base/register/components/registration-form.tsx`) had an
  unconditional `p-10` (`p-6 sm:p-10`).
- `GalleryGrid`'s photo grid rendered as a ~60px-wide sliver instead of
  full width. `body` is `flex flex-col`; a section root using
  `mx-auto max-w-[...]` (rather than a full-width `mx-4` wrapper) becomes
  a direct flex child of it, and per the flexbox spec auto cross-axis
  margins suppress stretch, sizing the box to its own max-content width
  instead. Text-heavy sections still landed near their max-width by
  coincidence (wide intrinsic content), but `GalleryGrid`'s cells are
  `next/image fill` (`position: absolute`, no intrinsic width), leaving
  nothing to size against. Added `w-full` alongside `mx-auto max-w-[...]`
  on `GalleryGrid`, and preemptively on `CourseOverview`, `RouteSupport`,
  and `GalleryHero`, which had the same latent risk.
- `src/app/globals.css` had a circular `--font-sans: var(--font-sans)`
  left over from the shadcn init script; pointed it at the correct font
  variable.
- `output: "standalone"` in `next.config.ts` broke Vercel deploys
  (`ENOENT: .next/next-server.js.nft.json` during `pnpm run build`) —
  standalone mode changes how Next writes its build-trace files, which
  Vercel's own build wrapper doesn't expect. Now gated on `process.env
  .VERCEL` so standalone output only applies to local/VPS builds; Vercel
  builds get its native output.
- `useCountdown` (`src/features/base/event/hooks/use-countdown.ts`) froze
  after the first render instead of ticking every second. It derived the
  displayed value from `Date.now()` directly during render, using only a
  tick counter to force re-renders — since that counter wasn't read by the
  returned expression, the React Compiler's auto-memoization (enabled via
  `reactCompiler: true`) cached the result keyed on the unchanging
  `targetISO` argument alone and never recomputed it. Now the interval
  callback computes the value and stores it directly in state, so the
  displayed countdown is itself the reactive value.
