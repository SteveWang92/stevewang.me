# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.9.0] - 2026-12-31

### Changed

- Mark Fuel Tracker as archived, finished as an offline Windows app

## [1.8.0] - 2026-12-25

### Added

- Add a Tesla Vehicle Monitor project card, also listed in Recently shipped

### Changed

- Refresh Recently shipped for the latest StackVitals, QuotaStation, and Ordering Dashboard releases
- Describe the Ordering Dashboard at v7.1 with its ERP automation, price checks, and rebate rounds
- Note StackVitals' Lightsail checks and its charts by day, week, month, or year
- Note QuotaStation's daily pricing updates and its pause when the system clock moves
- Show StackVitals' current overview and collector pages in the screenshots
- List PostgreSQL, Lightsail, Cloudflare Tunnel and Access, and Playwright among skills

## [1.7.0] - 2026-11-29

### Added

- Publish `/.well-known/security.txt` with vulnerability-reporting contacts
- Add Lab entries for a multi-repo release tool and a Windows battery tray utility

### Changed

- Refresh Recently shipped for the latest release of all five projects
- Describe the Ordering Dashboard at v5.0 with its order plan and full claim lifecycle
- Note StackVitals' generated security headers, Cloudflare Pages deploys, and GitHub OIDC collector role
- Note QuotaStation's refreshable pricing catalog and how each client's quota is read
- List Astro, Cloudflare Pages and DNS, security headers, and release automation among skills
- Show QuotaStation's current dashboard, with its day and session views, in the screenshot

### Fixed

- Remove sideways scrolling on narrow phone screens

### Security

- Enforce a content security policy and send security headers on every page

## [1.6.1] - 2026-10-04

### Changed

- Refresh Recently shipped for the latest Ordering Dashboard, QuotaStation, Shared Bill, StackVitals, and Fuel Tracker releases
- Describe the Ordering Dashboard at v3.7 with its daily list, replenishment orders, and multiple rebates
- Note QuotaStation's multi-device reset history, chosen time zone, and internet-time clock check
- Note Fuel Tracker's odometer photo reading, bulk delete, CSV import, and accessibility pass

## [1.6.0] - 2026-09-13

### Added

- Repository, Windows download, and screenshot links on the QuotaStation project card

### Changed

- Present QuotaStation as a released open-source product rather than a private one
- Refresh Recently shipped for the current QuotaStation, Ordering Dashboard, and Fuel Tracker releases
- Describe the Ordering Dashboard at v3.2 with its rebuilt interface, claims tracking, supplier order emails, and reserve quantities
- Note QuotaStation's configurable status line, session-level usage history, and compact quick panel
- Note Fuel Tracker's history filtering and search on its project card

### Security

- Update Astro to 7.3.0, clearing three high-severity advisories in its bundled image and SVG dependencies

## [1.5.0] - 2026-08-30

### Changed

- Add StackVitals to Recently shipped and refresh the strip for the latest StackVitals and QuotaStation releases
- Update QuotaStation with multi-machine usage, reset history, and redacted diagnostics


## [1.4.0] - 2026-08-23

### Changed

- Fix the "Recently shipped" strip to Fuel Tracker, QuotaStation, Shared Bill, and Ordering Dashboard, ordered by newest release and noting each project's latest substantive update
- Describe the Ordering Dashboard at v2.0 with weekly sales reporting now built into the app
- Note QuotaStation's usage charts and light theme on its project card
- Mark the Lab weekly reporting entry as merged into the Ordering Dashboard


## [1.3.0] - 2026-08-18

### Changed

- Tighten long project descriptions and switch project details to two columns
  at medium viewport widths for a more balanced reading rhythm
- Add QuotaStation as a featured private Windows project
- Note current QuotaStation alerts, Fuel Tracker data-quality checks, and
  StackVitals collector retention and failure signalling as active development
- Rename the purchasing project presentation to Ordering Dashboard and document
  its v1.3 import, commitment-tracking, review, and export capabilities
- Update Shared Bill from its retired Supabase backend to the current serverless
  AWS architecture
- Refresh the recently shipped strip for the August releases of Shared Bill,
  Ordering Dashboard, Weekly Report Manager, and QuotaStation
- Expand the technical profile with Rust, Tauri, PySide6, Windows integration,
  DynamoDB, API Gateway, and CDK
- Rename Career page to Experience
- Refresh project content and descriptions
- Update recently shipped strip for StackVitals 1.5 and add purchasing tools 1.2
- Expand StackVitals card with attention panel, history charts, and corrected
  Resend collector scope
- Expand purchasing tools card with purchase-order and sales-order import,
  configurable import groups, and committed/arriving netting
- Rewrite the weekly sales lab entry as the desktop reporting app it became


## [1.2.0] - 2026-07-16

### Added

- Lab page describing private reporting automation with sample-data demos
- StackVitals project card (renamed from Project Status Hub) with repo and site links

### Fixed

- Update stale Project Status Hub references and align lab divider styling

## [1.1.0] - 2026-07-07

### Added

- Tools page with client-side calculators:
  - Pallet calculator with weight limit
  - Price break evaluator
  - Order coverage calculator with MOQ rounding and reorder point
  - Freight space calculator
  - Rebate calculator
  - Cost change impact calculator
- Recently shipped strip on home page
- Shared Bill and Project Status Hub project cards with screenshots
- Social share image and person structured data
- 404 page

### Changed

- Update technical profile with current production stack
- Refresh project copy with current app status
- Align copy with private release status and repo facts

## [1.0.0] - 2026-06-22

### Added

- Initial Astro personal site with home, projects, and experience pages
- Project cards for Fuel Tracker and Shared Bill with demo images
- SEO metadata, robots.txt, sitemap.xml, favicon

[Unreleased]: https://github.com/SteveWang92/stevewang.me/compare/v1.9.0...HEAD
[1.9.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.8.0...v1.9.0
[1.8.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.7.0...v1.8.0
[1.7.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.6.1...v1.7.0
[1.6.1]: https://github.com/SteveWang92/stevewang.me/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/SteveWang92/stevewang.me/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/SteveWang92/stevewang.me/releases/tag/v1.0.0
