# Level 3 PDF replacement

## Current delivery (November 8, 2026)

`src/pages/Discipleship.jsx` builds reading and download links through
`src/config/assets.js`. These target CloudFront at
`https://d28muf2t6x3jzl.cloudfront.net/downloads/discipleship/level3/books/`.
Replacing files only in `public/downloads/a4` does not update those links.
The existing storage decision identifies the private S3 bucket as
`letthetruthbeknown` in `us-east-1`.

## Requested replacements

The user reports that books 2–8 show paired outer/inner pages, consistent
with booklet printing order. The user subsequently reports uploading the
updated files to AWS, but the website still shows the old PDFs. Neither the
uploads nor the served contents have been independently verified; no live
resources were changed by the assistant during this investigation.

| Book | Existing filename |
|---|---|
| 2 — Practical Christian Living | `02-practical-christian-living.pdf` |
| 3 — Sanctification | `03-sanctification.pdf` |
| 4 — Victory Over Sin | `04-victory-over-sin.pdf` |
| 5 — Jesus Christ | `05-jesus-christ.pdf` |
| 6 — Creation | `06-creation.pdf` |
| 7 — Spiritual Gifts | `07-spiritual-gifts.pdf` |
| 8 — Our Spiritual Armor | `08-our-spiritual-armor.pdf` |

## Replacement procedure

1. Obtain one updated PDF per book, mapped to the titles above. Check that
   each PDF has one upright reading page per PDF page, in normal reading
   order, with all pages present and readable.
2. Preserve copies of the current hosted originals before replacement.
3. Replace the corresponding S3 objects under
   `downloads/discipleship/level3/books/` using the existing filenames.
   Preserve inline PDF delivery metadata (`application/pdf` and
   `Content-Disposition: inline`). Leave book 1 unchanged.
4. Invalidate the seven affected CloudFront paths so cached originals are
   refreshed. Verify the served files after invalidation completes.
5. Verify both Read and Download from Level 3, including page order,
   orientation, completeness, and mobile readability. Update cover images
   only if the new scans change the displayed covers.
6. If these scans also replace the local A4 editions, update the matching
   files in `public/downloads/a4/discipleship/level3/books/` after verifying
   they are suitable for that edition. Local replacements alone do not
   publish the hosted PDFs.

Keeping the existing hosted filenames requires no React link changes.

## Troubleshooting stale PDFs after upload

In the AWS CloudFront console, select the distribution whose domain is
`d28muf2t6x3jzl.cloudfront.net`. Under Invalidations, create an invalidation
for `/downloads/discipleship/level3/books/*` and wait for Completed. This
refreshes cached objects for this folder, including book 1, without modifying
the stored PDFs. Reopen the website in a private browser window to exclude
previously cached browser copies.

If the old content persists, verify that the replacement was uploaded to
the bucket used by the distribution and the exact existing object key, for
example `downloads/discipleship/level3/books/02-practical-christian-living.pdf`.
An upload under `downloads/a4/…`, a changed filename, or different letter
case does not replace the object addressed by the current website link.
Open/download the object from the S3 console to verify its actual contents.

Reference: [AWS invalidation path rules](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/invalidation-specifying-objects.html).
