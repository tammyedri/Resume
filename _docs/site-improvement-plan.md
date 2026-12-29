# Portfolio site: UX/UI and frontend analysis and plan

Audit date: 29 December 2026. Scope: `index.html` (ten hash-routed views) and `not-on-my-cv/`, checked at 1440px and 390px.

This folder starts with an underscore so GitHub Pages does not publish it on the site. It is still visible in the repository.

## The misconception: "the site needs a redesign"

It does not. The burgundy and rose palette, the Instrument Serif headlines, the roman-numeral chapters and the oversized name hero already deliver the intended direction: refined editorial with a controlled amount of surprise. What holds the site back is accumulation. Ten design iterations are stacked on top of each other, and the strongest proof of the work is not yet on the page.

Every change below stays inside the current look.

## Does a hiring manager get the message in ten seconds?

On desktop, yes: name, three disciplines, three employers and one call to action.

On a phone, less so:

- The portrait covers the last letter of the first name, so the hero reads "TAMM EDRI".
- The navigation wraps to two rows plus a boxed button before any content.
- "Perspective" leads to About and "Experience" leads to the CV, so visitors have to guess.

## Why did it feel heavy before anyone read a word?

| Measure | Before | After phase 1 |
|---|---|---|
| First-load transfer (page, images) | 2.03 MB | 0.38 MB |
| Hero portrait | 369 KB JPEG | 65 KB WebP |
| Text elements under 12px, home page | 144 | 0 |
| Name wordmark font on phones | system fallback | bundled display face |

The main cause was that images inside hidden views were fetched on first load. They now load when their view is opened.

## Does the home page prove the work, or describe it?

Mostly describes.

- **Length:** about 12,000px on desktop and 14,400px on mobile, with 26 accordions and 50 links.
- **Missing photos:** four of the six flagship stories show a diagram card where a photo should be, and 13 of the 21 projects have no image at all.
- **Repetition:** "The practice", "Working philosophy" and "Field notes" make the same point three times.

Photos are the largest single improvement available, and they are a content task: each image needs to be chosen and rights-cleared before it goes on a public site.

## Why do inner pages look like a different site?

The stylesheet is ten layers deep.

| Measure | Now | Target |
|---|---|---|
| CSS size, in separate style blocks | 93 KB in 13 | under 40 KB in 1 file |
| Distinct breakpoints | 36 | 3 |
| Distinct colours | 119 | about 12 tokens |
| Classes never used in markup | 60 of 276 | 0 |
| Leftover Georgia declarations | 35 | 0 |

The leftovers are why About and The Feed Edit render bold Georgia headings while the home page uses Instrument Serif.

## Where do case studies lose the reader?

- On mobile the "Selected work" sidebar lands above the hero image.
- One case study shows the same photo twice: as the hero and as the video poster.
- The library filters take about 760px on mobile before the first project.
- 12 of the 13 recommendations are screenshots of text, hard to read on a phone and invisible to screen readers and search.
- The case-study template covers need, contribution, collaborators and result. It has no closing "proof" block (photo set, artefact or quote).

## What was breaking quietly?

Fixed in phase 1:

- The back button lost the visitor's scroll position.
- Unknown or outdated links silently showed the project library.
- There was no favicon.
- One job title was written two ways across the site.
- 45 of 67 controls were under 44px tall on mobile.

Still open:

- Hash routing gives every project the same link preview and a single indexable URL.
- Images have no width and height attributes, so pages shift as they load.

What already worked: text contrast passes on the home page, a skip link and visible focus rings exist, and no unverified figures are published.

## The plan

### Phase 0: safety (done on this branch)

- Removed the `reference/` working files from the published tree.
- Still needed from the repository owner: the files remain in the public repository's history. Either make the repository private, or rewrite history and treat the contents as already exposed.

### Phase 1: invisible fixes (done on this branch)

- Lazy-load images in hidden and below-fold views.
- Serve the hero portrait as WebP and preload it.
- Bundle a display face so the name wordmark looks the same on phones.
- Raise all text to a 12px minimum.
- Extend tap areas to 44px without changing the visual size of links.
- Restore scroll position on back and forward.
- Add a not-found view for unknown links.
- Add a favicon.
- Use one job title consistently, and reword one defensive line on The Feed Edit.

### Phase 2: a shorter home page (done on this branch)

- Removed the "contents" strip that repeated the header navigation.
- Five flagship stories instead of six; "Local Faces. Real Stories." is now a spotlight.
- Each collection ends with three linked spotlights in place of nested accordions (26 accordions down to 5, 50 links down to 33).
- "The practice", "How I work" and "Field notes" are one chapter; the header loses its "Field notes" item and fits one row on a phone.
- One link per destination within a section.
- Result: 12,077px to 10,085px on desktop (83%) and 14,423px to 13,010px on mobile (90%). The 60% target was not reached.
- What is left is mostly the five flagship panels. Getting to 60% means showing four flagships, or replacing the tall diagram panels with photos in phase 3. Both are content choices for the site owner.

### Phase 3: put photos on the flagship stories

- Pick five to eight rights-cleared images per flagship.
- Replace diagram cards with photos; keep one diagram per story as a secondary element.
- Depends on the site owner for image selection and permissions.

### Phase 4: case-study and library template (done on this branch)

- On mobile the "Selected work" list now sits after the story, not above the hero image.
- A case study with a video shows the video once at the top, without repeating the same photo.
- Two case studies end with a proof block: a quoted recommendation and a link to the full text.
- Flagship pages step to the previous and next flagship; other projects keep library order.
- Library filters collapse behind one "Filter & search" control on mobile.
- Photo-less library covers show the project type in place of a repeated title.
- Still open: a proof block for the other three flagships, which needs a quote, artefact or photo set for each.

### Phase 5: mobile header and hero (done on this branch)

- The full name is readable on a phone: the wordmark closes up above the portrait.
- The header fits one row on a phone without a menu button, because it now has four items.
- "Perspective" is now "About" and opens the About page; "Experience" is now "CV" and opens the CV page.

### Phase 6: consolidate the design system (done on this branch)

- Styles, script and content data live in `css/site.css`, `js/site.js` and `js/data.js`; `index.html` is markup only.
- One token block of 13 variables replaces seven overlapping ones.
- 229 unused style rules are gone; the stylesheet went from 99 KB to 70 KB.
- Distinct literal colours went from 102 to 36; near-duplicates now use a token.
- Every heading uses the display serif and all other text the body sans; bold Georgia and Arial fallbacks are gone.
- Low-contrast blue labels left from an older palette use burgundy.
- Every photo carries its width and height; layout shift on load and scroll measures 0.003.
- All three LinkedIn recommendations are text; the original screenshot opens on demand.
- Breakpoints went from 14 widths to 11. Reaching three needs a per-component redesign, so it stays open.
- Fixed in passing: the home hero overflowed sideways between 621 and 750 px wide.
- Each project has a real address, `/work/<id>/`, with its own title, description and preview image.
- Old `#project/...` links still open and rewrite themselves to the new address.
- Unknown addresses show the site's own "page not found" view; a `sitemap.xml` lists every page.
- The project pages are generated. After editing `index.html` or the project data, run `python3 _tools/build_pages.py`.

Phases 0 and 1 change nothing a visitor would call design. Phase 6 changes two things a visitor can see: stray headings now match the rest of the type, and blue labels became burgundy. Phases 2 to 5 stay inside the current look.
