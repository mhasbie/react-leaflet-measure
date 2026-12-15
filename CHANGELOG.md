react-leaflet-measure Changelog
=========================

## 3.3.0 (2026-12-15)

* Breaking: remove the UMD bundles and the `unpkg`/`jsdelivr` package fields. Browser/CDN users should load the ESM bundle via an import map or an `+esm` CDN URL (see the standalone react-leaflet v5 example) instead of the `ReactLeafletMeasure` global.

## 3.2.0 (2026-12-15)

* Bump package version to 3.2.0.
* Replace Babel, Jest, and Webpack with a Rollup build and Vitest unit tests.
* Build ESM, CJS, and UMD bundles (including minified UMD) and modernize package metadata (`type`, `exports`, `main`/`module`, `unpkg`/`jsdelivr`, `files`, `sideEffects`).
* Replace the webpack-based Playwright fixture build with an esbuild script.
* Remove obsolete Babel/Webpack/Jest config and the `deepmerge` override.

## 3.1.0 (2026-11-15)

* Remove unused dependencies.
* Add React as a peer dependency.
* Fix vulnerabilities in development dependencies.
* Add Jest unit and Playwright end-to-end tests.
* Add GitHub Actions workflows for pull-request tests and package releases.
* Update the GitHub Pages demo
* Cancel active measurements and detach map listeners when the control is removed.

## 3.0.1 (2026-01-11)

* NPM Audit Fix

## 3.0.0 (2025-11-28)

* Update Leaflet dependency to 1.9.4
* Update react-leaflet dependency to 5.0.0
* Update react dependency to 19.2.1
* NPM Audit Fix

## 2.1.1 (2019-02-07)

* Add website
* Update README
* Update package dependencies


## 2.0.7 (2018-12-29)

* Add example for react-leaflet v1
* Update README
* Update package dependencies


## 2.0.5 (2018-12-25)

* Make compatible with `react-leaflet@2.x`
* Update dependencies
* Add example
