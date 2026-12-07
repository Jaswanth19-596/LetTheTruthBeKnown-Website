# Site detail review — December 7, 2026

Scope: initial investigation followed by authorized implementation of the
changes possible with the available source. The table below preserves the
initial findings. See implementation status for completed work. No hosted
asset or deployment changes were made.

## Implementation status

- Implemented Ministry, baptism, church, and sharing copy exactly as supplied.
- Added Gospel Tracts between response and promise, with links to the existing
  Simple Plan and STOP libraries; added Forward to STOP tracts after the
  Simple Plan language list.
- Added the requested STOP print-order explanation above the language list,
  with paragraph spacing. Asset mappings remain unchanged.
- Intro now appears only on an initial Home visit without a fragment, and
  respects the existing per-tab session flag. Deep links bypass the cinematic.
  Storage exceptions no longer block entry/completion. The app is inert and
  body scrolling is locked during intro; Home scroll/focus is restored after
  completion. The five-second natural audio fade now continues across the
  full 1.5-second visual transition instead of subtracting fixed volume steps;
  Skip/error handoffs also fade smoothly from the current volume. Audio stops
  at the end of the intro rather than continuing over Home.
- Left Eternal Security's hosted file and the two colored cover replacements
  to the user, since the hosted PDF was not retrievable and original colored
  cover files were not available in the repository.
- Lint, production build, and whitespace checks pass. Vite reports that Node
  22.5.1 is below its supported version range, but the build succeeds.
- Browser verification could not run: starting Vite on 127.0.0.1:5173 failed
  with `listen EPERM`. Verify the natural and Skip transitions with audio on
  desktop/mobile, fresh/existing sessions, and root/hash/interior entry URLs
  from a local preview before publishing. Browser/device restrictions on
  programmatic audio volume still require device testing.

## Confirmed code and local asset findings

| Request | Location | Finding and proposed fix |
|---|---|---|
| Ministry wording | `/contact`, `src/pages/Contact.jsx`, Ministry information box | Current text is `Serving Africa & Beyond`. Replace with `Serving Jesus Christ in Africa and beyond.` |
| Gospel tracts between response and promise | `/seeking-truth`, `src/pages/SeekingTruth.jsx` | The mapped passages end with `How do I respond?` and are followed immediately by `God’s promise`. Insert a Gospel Tracts section between them, linking first to God’s Simple Plan of Salvation at `/gospel-tracts`, then STOP Tracts at `/stop-tracts`. This uses existing libraries; embedding entire tract contents is not implemented and is not assumed necessary. |
| Forward link | `/gospel-tracts`, `src/pages/GospelTracts.jsx` | No active onward STOP link exists at the end of the library. Add `Forward to STOP tracts` linking to `/stop-tracts` after the tract list. This adds a webpage link; inserting a link inside the actual downloaded PDF would be separate PDF editing. |
| Baptism wording | `/next-steps`, `src/pages/NextSteps.jsx`, `steps` array | Replace Get Baptized description with: `Baptism is your public declaration of faith in Jesus Christ. It symbolizes His Death, Burial and Resurrection and the death of your old life and the beginning of your new life in Christ.` |
| Church wording | Same array | Replace Find a Church description with: `Join a Bible-believing, and God-honoring Church where you can grow, learn, and fellowship with other Christians.` The repeated heading in the supplied message does not require a duplicate step. |
| Sharing wording | Same array | Replace Share Your Faith description with: `Tell others what Jesus has done for you! Your testimony is powerful and the Bible and Gospel tracts can help you lead others to Christ.` |
| STOP reading instructions | `/stop-tracts`, `src/pages/StopTracts.jsx`, introductory header | Add the requested explanation of print layout: outside pages 4 and 1, inside pages 2 and 3; read 1 through 4. The existing detailed guidance is commented out. Read, Download, and Original print layout currently resolve to the same CloudFront object because `getOriginalAssetUrl` aliases `getAssetUrl` in `src/config/assets.js`. Do not imply that Read currently serves the separate local reading edition. Inspect the hosted layout before finalizing instructions; if separate reading and printing editions are wanted, explicitly wire different assets. |
| Music transition | `src/components/IntroScreen.jsx`, `updateProgress` and `handleTransition` | A fade already exists. The video is scaled to a 70-second timeline; volume decreases over the final five seconds. Transition begins at 68.5 seconds and subtracts 0.1 from volume every 100 ms while the visual overlay fades over 1.5 seconds. At a natural transition, volume is about 0.3, so it can reach zero in about 0.3 seconds. Replace overlapping fade calculations with one smooth elapsed-time envelope, matching the visual transition, and verify audible behavior in desktop/mobile browsers. The site currently unmounts the audio with the intro, so continuing low music into Home requires keeping the audio mounted through that handoff. |
| Entry page consistency | `src/App.jsx`, `src/components/ScrollToTop.jsx`, `src/pages/Home.jsx` | Home already orders Seeking the Truth before The Gospel Message. Intro is an overlay on every route, controlled by sessionStorage; completion only hides it and sets `introShown`, with no navigation or scroll reset. A fresh visit to an interior route can therefore show intro and then that interior page. A `/#gospel-message` visit can scroll to the video underneath the overlay before intro ends. These are code-supported explanations, not a reproduced live-browser incident. Recommended: run cinematic intro only on unfragmented Home visits and reset the Home scroll/focus on completion; preserve intentional deep links. If every intro must end on Home, explicitly navigate there instead, accepting that this changes deep-link behavior. |
| Eternal Security size | `/discipleship?level=1`, `src/pages/Discipleship.jsx`, Level 1 book 2 | Hosted PDF key is `downloads/discipleship/level1/books/02-eternal-security.pdf`. Cover uses the same CSS dimensions as other lessons; there is no book-specific size override. Local cover renders normally. Local A4 PDF has 16 A4 pages; first page was rendered and visually checked at normal size, and selected interior-page drawing transforms match other lessons. This does not verify the hosted PDF. Download that exact CloudFront object, inspect page boxes/content placement, compare with the local edition, and replace only after confirming the full replacement is complete and readable. Preserve object key/case and inline PDF metadata; refresh CDN/browser caches when replacing the same key. CSS changes will not repair undersized content inside the hosted PDF. |
| Colored book covers | `/resources?category=guides` (also `/further-study?category=guides`), `src/data/books.js`, `studyGuides` | Know Your Bible Better and Raising Prince use local PNGs under `public/covers/resources/books/`. Both were opened and visually confirmed to be black-and-white title pages. These are Study Guides, not entries on the newer `/books` page. No separate colored cover PDFs were found in the repository file inventory; this does not establish whether they exist in AWS or elsewhere. Locate the original colored cover PDFs/images, verify exact filenames and delivery URLs, render PDFs to images, and replace these PNGs or update the image fields. If the actual book PDFs must include colored covers, replace/prepend those covers in the documents separately. |

## Verification limits and implementation checks

- Code and local images were inspected. The local Eternal Security first page
  was rendered with Poppler and visually reviewed; selected page boxes and
  transforms were compared with the other Level 1 lessons using pypdf.
- Direct retrieval of the hosted Eternal Security PDF failed because this
  execution environment could not resolve the CloudFront hostname. No claim
  is made about current live asset contents or which files exist in AWS.
- The initial audit made no application changes; implementation validation is
  recorded above.
- After implementation: run lint/build; check the new reading flow and links;
  test intro completion and skip with sound enabled, root/hash/interior entry
  URLs, fresh and existing sessions, and mobile; verify hosted PDF page size,
  order, readability, cover images, and both Read and Download actions.
- The church-attendance question in the supplied message is a personal message
  for its human recipient, not a website change.
