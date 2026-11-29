# Goodworks UI Review Overlay

This is an optional development overlay for reviewing the Goodworks demo. It shows numbered proposed rewrites attached to page content and lets you add local notes. The overlay is loaded by a separate JavaScript module; it does not add review components to the Goodworks app or save notes to a server.

## Start the site with review notes

From the Goodworks project folder, run:

```bash
GOODWORKS_REVIEW_OVERLAY=1 npm run dev -- --host 0.0.0.0
```

Then open the local URL Vite prints, such as `http://localhost:8080/`. The **Review notes** control appears in the upper-right corner. Without `GOODWORKS_REVIEW_OVERLAY=1`, the overlay module is not injected. It is also excluded from production builds.

## Use the overlay

- **Review notes** shows or hides the suggestions prepared in `review-notes.json`.
- **Add note** lets you click a visible page item and write a pinned note.
- **Restore suggestions** restores prepared review balloons for the current page.
- **Clear page notes** removes user notes and hides prepared review balloons for the current page in this browser.
- The tour only shows notes whose target is currently visible; move through the tour to see suggestions for its other cards.

User notes and dismissed suggestion IDs are stored in this browser's `localStorage`, keyed by origin and page path. They remain until cleared or browser storage is removed. Prepared suggestions live in the separate `review-notes.json` file; editing that file does not require changing Goodworks app source.

To remove the overlay, stop the dev server and restart it without `GOODWORKS_REVIEW_OVERLAY=1`. The public site and production build do not include it.
