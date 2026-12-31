# OpenPGP.js vendor file (optional PGP tool)

`openpgp.min.mjs` is the **unmodified prebuilt ESM file** from OpenPGP.js
v6.3.3. It is loaded lazily, from this same-origin file only, when the user
runs an action in the optional PGP tool (`/tools/pgp`). It is not imported by
the vault encryption, unlock, backup or recovery code.

## Licence notice

- Library: OpenPGP.js (https://openpgpjs.org/)
- Version: 6.3.3
- Source: https://github.com/openpgpjs/openpgpjs (package `openpgp` 6.3.3)
- Licence: GNU Lesser General Public License, version 3 or later
  (LGPL-3.0-or-later; the npm package metadata says `LGPL-3.0+`).
  The full licence text is in `LICENSE` in this folder.
- The file keeps its original header comment with version and licence.
- This file is **not modified** and **not bundled or minified** into the app
  chunks. It is a separate, replaceable asset, as required for LGPL compliance.

Source offer: the exact unmodified file comes from the `openpgp` npm package
version 6.3.3, whose source is published at the GitHub link above under the
same version tag.

## How to replace this file

Any user can replace the library with another build of the same API:

1. Get the prebuilt browser ESM file `dist/openpgp.min.mjs` (or a compatible
   build you made from OpenPGP.js source under the LGPL).
2. Overwrite `openpgp.min.mjs` in this folder with it. Keep the file name.
3. Keep the matching licence text in `LICENSE` and update this notice.
4. Rebuild the app so the new file is copied into `dist/vendor/openpgp/` and
   added to the offline precache.

The current shipped file's SHA-256 is
`5d63085d570ae5daf5541ea1fa862f49b051444f96650a03b640671fea739da7`.

If this file is missing or fails to load, the PGP tool shows a clear error and
does not fall back to any remote script. All other vault features keep working.
