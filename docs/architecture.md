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
- **Intro Screen State (`App.jsx`)**: Owned in the root `App` component and persisted via `sessionStorage` (`introShown`). It ensures the introductory cinematic animation only plays once per session.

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
