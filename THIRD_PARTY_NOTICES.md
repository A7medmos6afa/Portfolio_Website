# Third-party notices

QORVA's own code in `src/` is original work (see `LICENSE`). The project builds on the open-source
software and fonts below, each under its own licence. Nothing here is copied from another website's code.

## What ships to visitors

| Component | Licence | How it is used |
|---|---|---|
| [Astro](https://astro.build) (including its client-side router) | MIT, Copyright (c) 2021 Fred K. Schott | Site generator. A small part of its router script is bundled into the pages. |
| [Manrope](https://fonts.google.com/specimen/Manrope), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif), [IBM Plex Sans Arabic](https://fonts.google.com/specimen/IBM+Plex+Sans+Arabic) | SIL Open Font License 1.1 | Loaded from Google Fonts. Not redistributed in this repository. |
| [Decap CMS](https://decapcms.org) | MIT | Loaded from a CDN on the `/admin` page only. Not part of the public site. |

The MIT licence requires that its copyright and permission notice be kept with copies of the software.
The full MIT text is below.

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
> associated documentation files (the "Software"), to deal in the Software without restriction, including
> without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the
> following conditions: The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF
> ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
> FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
> LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE,
> ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Build-time only (not shipped to visitors)

`npm install` also fetches development tooling. A licence scan of the lockfile (`package-lock.json`) shows:
MIT (about 198 packages), Apache-2.0, ISC, BSD-2-Clause, BSD-3-Clause, BlueOak-1.0.0, CC0-1.0 and 0BSD, plus:

- `lightningcss`: MPL-2.0. CSS processing at build time.
- `@img/sharp-*` and `@img/sharp-libvips-*`: Apache-2.0 and LGPL-3.0-or-later. Image tooling used by Astro at
  build time. This site does not process images through it, and none of it appears in the built site.

Re-run a scan whenever dependencies change (for example with `npx license-checker --production --summary`).

This file is a good-faith inventory, not legal advice.
