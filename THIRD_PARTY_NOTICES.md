# Third-party notices

## Jerry's photo gallery

The presentation and portions of the styles in `src/components/PhotoGallery.astro`
are adapted from Jerry's Blog, `src/pages/photos/index.astro`:
https://github.com/jerry609/jerry609.github.io

Reference revision: `62e68fd6ccdda90f2b401d880d2ba613dc35607d`.

Licensed under the Apache License, Version 2.0. A copy is included at
`licenses/jerry-photo-gallery-Apache-2.0.txt`.

Modifications for this blog include integration with its existing Astro layout,
an explicit photo list template, year filtering, pagination for
the draggable table, keyboard and touch interaction fixes, and generated WebP
previews. The color ribbon has been replaced with an original memory-coordinate
index, and on-page promotional credit has been removed while this attribution
and the license remain in the source distribution.

Original photos and text belong to their respective owners; no photos
from Jerry's Blog are included.

## Status timeline

The status timeline layout and excerpt interaction are adapted from the design
of `src/pages/murmurs/index.astro` and `src/pages/murmurs/[...id].astro` in
https://github.com/jerry609/jerry609.github.io (Apache-2.0).
The license is included in `licenses/jerry-photo-gallery-Apache-2.0.txt`.

This implementation uses the blog's own navigation and colors, a new notebook
illustration, separate Markdown entries, China-time date handling, measured
long-note folding, anchor navigation, and an integrated publishing command.
No personal posts or images from the reference site are included.

## Fonts

Source Serif 4, Geist, and Geist Mono are self-hosted through their Fontsource
variable-font packages. These fonts are distributed under the SIL Open Font
License 1.1; copies are in `licenses/source-serif-4-OFL.txt`,
`licenses/geist-OFL.txt`, and `licenses/geist-mono-OFL.txt`.
