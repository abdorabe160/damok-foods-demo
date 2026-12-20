DAMOK FOODS — demo website, version 2.1
=======================================

WHAT THIS IS
------------
A one-page export site for an Egyptian IQF (individually quick frozen) fruit and vegetable
supplier, built as a demo. It opens on index.html with no build step, no server and no
external requests: every font fallback, script, style and image is in this folder.

IMPORTANT — WHAT IS REAL AND WHAT IS NOT
----------------------------------------
There is no verified public information about a company called Damok Foods. Before building
this we checked: damokfoods.com, .net, .eg, .co, .org, damok-foods.com, damok.eg and several
site-builder subdomains (none resolve), the .com/.com.eg registry records (not registered),
and web search for the name as an Egyptian frozen-food exporter (no match). The line
"Seven steps. One accountable partner." also appears word for word on six unrelated websites,
which suggests the reference material was a generated sample page, not a real company's site.

So this demo contains NO company facts. Specifically:
- The five product lines in "The range" are placeholders written to show the table design.
  They are not Damok Foods' range.
- No certification is named (BRC, ISO, HACCP, Organic...). Nothing is claimed.
- No client names, no volumes, no tonnage, no founding year, no addresses, no phone numbers,
  no export markets, no port names, no prices.
- All photography is free stock, labelled "Illustrative photography" on the page.

Everything that would make it the company's real site is listed under PLACEHOLDERS below.

WHAT CHANGED IN VERSION 2.1
---------------------------
Three stage photos were replaced after review, because the pictures did not match their stage:
- Stage 03 (Partner processing) was a line of apples. It is now strawberries soaking in water.
- Stage 04 (Quality control) was a conveyor of dates. It is now a punnet of strawberries being
  handled and looked over, fruit in sharp focus.
- Stage 05 (Packaging) was dates being packed. It is now strawberries in punnets under film.
Nothing else changed: same layout, same copy in both languages, same seven stages in the same
order, same scroll mechanics, same reduced-motion layout. The scroll video and all screenshots
were re-recorded from the new photographs.

WHAT CHANGED FROM VERSION 1
---------------------------
Version 1 drew a strawberry in SVG and animated it through seven stages. The feedback was that
it looked fake. Version 2 drops the illustration and uses photography: the seven-stage journey
is now seven full-bleed photographs that cross-fade as you scroll, each paired with the stage
number, name and one line of copy. Typography, spacing and colour were calmed down: one paper
tone, one ink tone, one accent, a serif for headings, small caps for labels, and much more
white space. The page reads like an exporter's site rather than a landing page.

FILES
-----
index.html            the page (English copy is in the markup, Arabic is applied by app.js)
styles.css            all styling, including the sticky journey and the reduced-motion layout
app.js                copy in both languages, product and stage data, scroll logic, lazy images
assets/               9 photographs, WebP, two widths each (about 1.9 MB in total)
shots/                screenshots: desktop, mobile, Arabic, reduced motion (v2.1)
journey-scroll.mp4    a 7-second screen recording of the scroll journey (1440x900)
IMAGE-CREDITS.md      every photo with its Pexels page, photographer and licence

HOW THE SCROLL JOURNEY WORKS
----------------------------
- The section is 720svh tall. Inside it a 100svh panel is position: sticky, so the picture stays
  put while the page scrolls past it.
- One scroll listener, throttled with requestAnimationFrame, reads the section's offset and
  works out a progress value from 0 to 1. That value picks the stage (seven equal slices),
  sets the cross-fade, moves the thin progress rail and the "03 / 07" counter.
- Each stage's photo is a fixed, absolutely positioned figure with opacity 0; the active one
  gets opacity 1 with a 900 ms transition, plus a slow scale from 1.06 to 1 so the image feels
  alive without moving the layout. No layout thrash, no libraries.
- Only the current photo and its two neighbours are given a src; the rest stay empty until they
  are needed, so the first paint does not wait for seven full-size images.
- The top bar hides while the journey is on screen (body.in-journey) so nothing competes with
  the photo.
- prefers-reduced-motion: the sticky journey is switched off entirely and the seven stages are
  printed as a plain stacked list with the same photos, numbers and text. No transitions.
- Arabic switches the whole page to dir="rtl", swaps the serif for a Naskh face, mirrors the
  gradients and the progress rail, and translates every string including the stage copy.

WHAT WAS LEARNED FROM REAL EXPORTER SITES
-----------------------------------------
Read while designing: Domic Foods (domicfoods.com), APIC Agri Export (apicagriexport.com),
Alamira Foods (alamirafoods.com), Dirafrost (dirafrost.com, AGRANA Fruit Belgium) and Ardo
(ardo.com). Givandan (givandan.com) and Snow Fresh (snowfresh.net) could not be reached, so
nothing here is based on them.

What those sites do that this demo copies:
- A claim in the first line, not a slogan: APIC's "We don't source. We grow." Domic's
  "we are not selling goods we are selling quality". Hence "Frozen at the field. Shipped on spec."
- A plain product table with form and calibre in millimetres, not a photo grid of dishes.
- Specifications up front: variety, cut, calibration, packing. APIC publishes 15-25 mm and
  25-35 mm calibration and names its varieties; that level of detail is what makes a buyer trust
  the page. This demo shows the table shape but leaves the values as "On request" because we
  have no real ones.
- Contact and market access made easy: Alamira puts two phone numbers and an email at the top.
- Restraint: white or paper background, one accent colour, serif headings, small labels,
  large photography. None of the five uses gradients, cards or stock "team" photos.

PLACEHOLDERS TO REPLACE WITH THE COMPANY'S OWN FACTS
----------------------------------------------------
1. Product lines, forms and calibres (app.js, PRODUCTS) — real names, cut, calibre in mm, packing.
2. Certifications and audits (currently nothing is claimed; add only what they hold, with numbers).
3. Export markets and ports actually shipped from.
4. Cold store capacity, lines, tonnage per season, founding year.
5. Address, phone, WhatsApp, email, VAT/registration if they want it shown.
6. Their own photography: field, line, cold store, loading. Replace assets/ and drop the
   "Illustrative photography" line once the photos are theirs.
7. The quote form (currently a front-end demo that shows a confirmation and sends nothing).
8. Domain, page title and meta description.

STILL WEAK
----------
- No real company content at all, by necessity. The page is a shell with the right shape.
- The stock photos are generic. Stage 06 (cold storage) is the weakest: a real cold store, but
  not a strawberry cold store. Stage 04 shows strawberries being handled and looked over, not a
  laboratory, because free stock photography of a strawberry inspection line does not exist.
  Both are placeholders for the client's own photography.
- The Arabic copy is a careful translation but not reviewed by a native copywriter.
- The quote form does not send anything; it needs a backend or a form service.
- No CMS: content changes mean editing app.js.

HOW TO VIEW
-----------
Open index.html in any browser. For the fonts to load as intended, keep the folder together.
Tested in Chrome at 1440x900, 1280x720, 390x844 and 375x667, in both languages, with and
without reduced motion.
