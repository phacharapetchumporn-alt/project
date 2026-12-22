# Project Task Roadmap: What U Wear ? — Full HTML Migration, Bug Fixes, Security & Redesign

## Overview
- **Objective**: Migrate the entire PHP/MySQL codebase to a 100% static HTML/CSS/JS web application (zero PHP files), fix all Phase 1 bugs, apply Phase 2 security & modular refactor practices, deliver Phase 3 enhancements (body shape quiz, wardrobe CRUD, history, contact cleanup, reference `database.sql`), and redesign the UI with a modern editorial fashion aesthetic.
- **Key Decisions**:
  - Client-side persistence using `localStorage` (accounts, session, addresses, quiz history, reports) + `IndexedDB` (uploaded costume images) so it works directly via `file://` or any static server without PHP/MySQL.
  - Classic namespaced scripts (`window.WUW.*`) instead of ES modules so pages work over both `file://` and `http://localhost`.
  - Rename `dashbord/` → `dashboard/` and preserve all existing image assets (`front-end/costume/`, `front-end/image/`, `dashboard/uploads/`).

## Phase 1: Planning, Asset Migration & Core Foundation
- [x] Task 1.1: Preserve `dashbord/uploads/` into `dashboard/uploads/` and remove obsolete `.php` files after migration
- [x] Task 1.2: Create design system stylesheets (`assets/css/tokens.css`, `components.css`, `auth.css`, `frontend.css`, `dashboard.css`)
- [x] Task 1.3: Create shared JS modules (`assets/js/storage.js`, `auth.js`, `ui.js`) with Web Crypto SHA-256 + fallback, IndexedDB, safe DOM escaping, toast/modal helpers, auth guard

## Phase 2: Feature Pages Implementation (HTML/JS)
- [x] Task 2.1: Create `index.html` (editorial landing page) and `form-login.html` + `assets/js/login.js` (Sign In / Sign Up / validation / redirect)
- [x] Task 2.2: Create `front-end/pro.html` (3-step quiz: Gender → Body Shape → Style & Occasion), `front-end/result.html` (outfit result, styling notes, history, save action), `assets/js/quiz.js`, `assets/js/result.js`
- [x] Task 2.3: Create `front-end/pro-about.html` and `front-end/pro-contact.html` (clean What U Wear ? content + working message form)
- [x] Task 2.4: Create `dashboard/dashboard.html`, `dashboard/costume.html`, `dashboard/addcostume.html`, `dashboard/report.html`, and unified `assets/js/dashboard.js`

## Phase 3: Cleanup, Documentation & Schema
- [x] Task 3.1: Remove old `.php` files and redundant legacy CSS/JS files (`dashbord/`, root `confic.php`, `connect.php`, `connect2.php`, `process.php`, `procress-login.php`, `script.js`, `style.css`, `front-end/*.php`, `front-end/pro.css`, `front-end/pro.js`)
- [x] Task 3.2: Create reference `database.sql` (normalized schema with `user_id` foreign keys) for optional future backend migration

## Phase 4: Verification & Testing
- [x] Task 4.1: Verify zero `.php` files remain, zero broken relative links/image paths, and valid JS syntax via `node --check`
- [x] Task 4.2: Run automated smoke tests (all 194 refs, 32 outfit PNGs, body shape & legacy images, SHA-256 ASCII/Thai hash, auth & sanitization logic)
- [x] Task 4.3: Update `todo.md` to completed and present concise summary of changes + how to test
