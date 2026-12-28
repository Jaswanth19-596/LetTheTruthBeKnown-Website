# Architecture

## File Map
| File | Role |
|---|---|
| `src/main.jsx` | React root rendering entry point. |
| `src/App.jsx` | Main routing setup and layout wrapper, imports all pages. |
| `src/components/Navbar.jsx` | Stream-based dropdown navigation component. |
| `src/pages/Home.jsx` | Hook hero entry point, offering the 3-stream selector cards. |
| `src/pages/SeekingTruth.jsx` | Unsaved-stream entry page with interactive Worldview Explorer. |
| `src/pages/Discipleship.jsx` | New Christian stream: structured Bible study paths. |
| `src/pages/Resources.jsx` | Pastor/Mature stream: general ministry resources. |
| `src/pages/SalvationQuiz.jsx` | Interactive quiz routing users based on answers. |
| `src/styles/index.css` | Global CSS and design tokens (CSS variables) for the theme. |

## Data Flow Diagram
```mermaid
graph TD
    User([User]) --> App
    App --> Router[React Router]
    Router --> Navbar
    Router --> Home[Home / Hero]
    
    Home -->|Unsaved Stream| SeekingTruth
    Home -->|New Christian| Discipleship
    Home -->|Pastor/Mature| Resources
    
    SeekingTruth -->|Takes Quiz| SalvationQuiz
    SeekingTruth -->|Static Assets| Public[public/downloads]
    
    SalvationQuiz -->|Result: Saved| NextSteps
    SalvationQuiz -->|Result: Unsaved| SeekingTruth
```

## Key State Ownership
- **Quiz State (`SeekingTruth.jsx` / `SalvationQuiz.jsx`)**: Owned locally within the specific page components. Uses `useState` to track current step, answers, and analysis. This lives locally because the state is ephemeral and only relevant to the active user session within that specific component flow.
- **Intro Screen State (`App.jsx`)**: Owned in the root `App` component and persisted via `sessionStorage` (`introShown`). The cinematic plays on initial unfragmented Home entry only, once per tab session when storage is available. Interior routes and Home section links bypass it. Storage failures do not prevent entry. While it plays, the underlying app is inert and body scrolling is locked; completion restores Home's top position and focuses its heading after React removes inert. The Home hero precedes the Gospel video. Intro audio fades over the final five seconds; its remaining volume tapers over the full 1.5-second visual handoff, including Skip/error completion, then stops. It does not continue playing on Home.

## Gospel detail updates (December 7, 2026)
- `/seeking-truth` places Gospel Tracts between How do I respond? and God’s promise, linking to God’s Simple Plan of Salvation and STOP Tracts in that order. `/gospel-tracts` ends with Forward to STOP tracts.
- `/stop-tracts` explains the supplied pamphlet print order (4/1 outside, 2/3 inside). Hosted file mappings remain unchanged; Read, Download, and Original print layout currently resolve to the same CloudFront asset.
- Contact ministry and Next Steps baptism/church/sharing descriptions use the supplied replacement text. No backend, schema, asset-key, or endpoint changes.
- Eternal Security's hosted PDF and the two colored Study Guide covers remain asset follow-ups; see `site-review-december-7-2026.md` for verified local findings and exact locations.

### Peter Morris thank-you letter typography
- The scroll reveal animates a single measured content height over 1.8 seconds, with the bottom roll attached to that same boundary. Text stays fully opaque and stationary on the paper as the boundary uncovers it; fractional grid sizing must not create a second clipping edge that trails the roll. `Contact.jsx` observes the inner manuscript with `ResizeObserver` so font loading and mobile wrapping update the natural height. Opening/closing can reverse mid-transition, closed content stays inert, and reduced-motion preferences disable the transition.
- Timing update validation: lint, production build, and whitespace checks pass. Live animation verification remains pending: Chrome remote debugging was unavailable and the local preview server was denied socket binding (`EPERM`). Vite also warns that the installed Node 22.5.1 is below its supported version, although the build succeeds.
- The expandable personal letter on `/contact` uses Lora for body copy and Cinzel for Peter's signature. A larger opening line and selective semantic `strong` emphasis distinguish the main purpose, salvation invitation, and Scripture study encouragement from regular text.
- Short inline quotations use italic Lora. Ephesians 2:8–9, Romans 6:23, John 14:6, and Acts 17:10–12 use content-sized blockquotes with larger italic text, gold rules, and smaller bold references. The letter retains its existing message and open/close behavior, with responsive font sizes and no fixed reading height.

### Homepage introduction typography
- In God’s Will and His Promise, both Scripture disclosures (Genesis 1:31 and John/Romans) open by default using native `details open`; readers can still collapse them. The full welcome and purpose disclosure remains closed by default.
- At the user's request, the Introduction and God’s Will and His Promise typography was restored to its original appearance: removed the added bold/italic emphasis and restored the original paragraph, lead, quotation, summary, and citation styles. Scripture disclosures still open by default. Peter Morris's Contact-page letter styling is separate and retains its emphasis.
- Validation: lint, production build, and whitespace checks pass. Visual browser verification remains pending because the local preview server is blocked by this environment's socket restrictions.

## Topic-based Bible FAQs (October 15, 2026)
- `/faqs` renders `src/data/faqs.json`: 36 canonical topics and 47 distinct questions from the supplied FAQ manuscript. Two additional index aliases cover false religions/churches and spiritual battle, bringing the index to all 38 source headings.
- `src/pages/FAQs.jsx` owns transient search state. Search includes topic names, aliases, answers, Scripture references, and fuller explanations. Native `details`/`summary` controls provide keyboard-accessible disclosure without fixed-height clipping.
- Topic and question IDs are stable fragment destinations. The contents clears a search before navigating. No backend, persistence, or endpoint changes were introduced.

## Resource book catalog (December 5, 2026)
- `src/data/books.js` is the catalog for the existing Answer Books and Study Guides, plus new entries in `additionalBooks`.
- `/books` renders the dedicated `src/pages/Books.jsx` library with co-located `Books.css`. Pastor → Books links here in desktop and mobile navigation. The desktop Pastor menu supports hover and click; an invisible pointer bridge spans the gap to its submenu. `/books` activates the Pastor navigation state.
- Books is no longer a Resources category. Legacy `/resources?category=books` and `/further-study?category=books` URLs redirect to `/books` with history replacement.
- New book entries use a stable `id`, `title`, optional `author`, `description`, optional `image`, and `pdf` (a permanent HTTPS PDF URL, or `null` while awaiting upload). Use `getAssetUrl('folder/file.pdf')` for paths on the existing CloudFront distribution, or the complete supplied URL.
- Resource category counts come from catalog lengths. An empty Books library displays a coming-soon message. A listed book without a PDF displays “Available soon” instead of an actionable link. Cover images are optional.
- Book links reuse the existing PDF access limiter. The catalog is static client-side data; no bucket listing, backend, persistence, or API changes were added.
- Resources uses parchment controls, Cinzel headings, Lora body text, and a two-column category selector on small screens.

### Adding the supplied books
1. Add each confirmed title to `additionalBooks` with a unique `id`; do not invent titles or AWS object paths.
2. Set `pdf` to its supplied public delivery URL after upload. Prefer the existing CloudFront delivery URLs; private S3 object URLs and expiring signed URLs are unsuitable for permanent catalog entries.
3. Set `image` to an optional cover image path or URL. A cover PDF is separate source material, not an image URL; render it to a cover image before using it here. Store local covers under `public/covers/resources/books/`. If the cover uses a different host, allow that exact host in `public/_headers` under `img-src`.
4. Confirm each supplied PDF and cover loads. Read PDF opens the browser's PDF viewer in a new tab. The download attribute is advisory for cross-origin PDFs; saving may require the viewer's download control or an AWS response configured for attachments.

Validation: run `npm run lint` and `npm run build`. The dedicated Books page now lists First Timothy (John Wilkerson) and Starting a Church using the exact S3 object keys supplied in screenshots. Both PDFs and JPEG covers use the existing CloudFront distribution, already permitted by the content security policy. Preserve the capital letters in `StartingChurch_entire.pdf`. Corrected the broken First Timothy cover URL to `first_timothy_john_wilkerson_cover.jpg` (single `l`), matching the author spelling in the PDF key. Live asset verification was attempted but could not complete: the execution environment could not resolve the CloudFront hostname, and the web retrieval service could not access the assets. Confirm the live PDF and cover URLs in a browser before deployment.

### Local preview
Run `npm run dev` from the project root, then open `http://localhost:5173/books`. On December 5, the managed execution environment rejected server socket binding with `listen EPERM` on both `0.0.0.0:5173` and `127.0.0.1:5173`; the preview must be started from an unrestricted local terminal.

### Books navigation and cover verification
- Verified `/books` in the running localhost browser: both book titles, both loaded covers, and PDF actions render. Opened Pastor, confirmed its Books link targets `/books`, and clicked it successfully.
- Verified the corrected First Timothy cover directly through CloudFront; the browser displayed the actual image (1686 × 1275). The earlier environment/network limitation above describes the initial checks, not this successful browser verification.
- Lint, production build, and whitespace checks pass. Vite reports that the installed Node 22.5.1 is below its supported range, although this build succeeds.

### Contact form simplification (December 7, 2026)
- Removed the Subject dropdown, its required validation, and subject state/payload field. The form now collects Name, Email, and Message; outgoing email uses the fixed subject “New Gospel Site Contact Message.” The delivery endpoint and rate limiting are unchanged.

## Ministry review follow-up (December 28, 2026)

- STOP Tracts uses separate CloudFront URLs for reading and printing. Read PDF and Download PDF link to the seven chronological reading editions in `downloads/stop_tracts/single_page_stoptracks/`. The six original print layouts retain their unchanged CloudFront object keys and PDF access limiter. Farsi has only a reading edition. All PDF links use the existing CloudFront helper; the local copies are retained as source assets, not served by the catalog.
- Homepage Contents links to the Gospel video, Introduction, Our Resources, and Thank You for Visiting. The footer also links to `/contact#thank-you`; that fragment scrolls to and opens the letter, including subsequent navigation to the same fragment. The letter retains its single-boundary parchment reveal and includes the requested missionary byline, past-tense greeting, birth/salvation dates, and a link to the Gospel.
- Contact displays the already-correct .org addresses as clickable email and HTTPS links. Existing Formsubmit delivery routing is unchanged; DNS, site availability and mailbox delivery still require verification.
- Starting a Church now includes Rick Martin in the existing author metadata.
- Intro uses the existing poster image while the video loads and a ten-second no-progress watchdog to begin the standard 1.5-second handoff if playback stalls or is blocked. The change mitigates a potential blank/stuck iOS intro; the reported device issue remains unverified. No new media or persistence changes.
- Pending: verified AWS reading URLs for all STOP editions and a separate Farsi print source/URL; YouTube owner must confirm the documentary privacy/embedding settings or supply a publicly viewable link. No change to the documentary ID. See [the December 28 review](site-review-december-28-2026.md) for validation details.

### Farsi STOP reading edition follow-up
- The supplied `public/downloads/a4/stop_tracts/farsi.pdf` is already four sequential, portrait A4 pages; it is byte-identical to `docs/stop-track-farsi.pdf`. Rendered all four pages and confirmed the cover, numbered sections 1–2, numbered sections 3–4, and closing panel. Do not apply the two-spread splitting script to this source. No file conversion or modification is required. The user supplied the upload folder and requested that its reading URL be wired without AWS access. No Farsi print-layout source has been supplied.

- AWS destination confirmed by the user’s seven-object S3 screenshot: `downloads/stop_tracts/single_page_stoptracks/`. The prior URLs used the misspelled folder `single_page_stoptracts` (with a t), returning AccessDenied. All seven keys now exactly match the screenshot, including the folder spelling with a k. No AWS access was attempted after the code-only request. Live CloudFront delivery verification remains pending.
