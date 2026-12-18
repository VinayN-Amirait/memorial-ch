# In Loving Memory — memorial website starter

A responsive, editorial-style memorial website prototype built with plain HTML, CSS and JavaScript. It can be hosted as a static site on Vercel, Netlify, GitHub Pages or any web host.

## Preview locally

Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Included in this prototype

- Responsive home page, story section, public memory gallery and private-letter introduction.
- Guest contribution form with public/private selection.
- Optional recipient and milestone fields for private letters.
- Demo family and administrator dashboards.
- Local demo submission list and JSON export.
- Placeholder photography and editable copy.

## Important: before accepting real family submissions

This is a **front-end prototype**, not a secure production memorial platform. Demo submissions are saved only in the visitor's browser using `localStorage`. They are not sent to the family, not shared between devices, and can be cleared by the visitor. File selections are not uploaded or archived. The demo access codes (`remember` and `admin123`) are visible in this source and are not authentication.

Do not use this prototype to collect real private letters, personal photographs, or sensitive family content until a secure backend is connected.

### Production architecture recommended

Use a managed backend such as Supabase (Postgres + private object storage + Auth) or an equivalent service.

- **Public contributions:** store as `pending` by default. Only approved records should be readable from the public gallery.
- **Private contributions:** separate table or strict row-level security policy; never include them in public gallery queries or public API responses.
- **Family access:** authenticated family accounts with role-based access. Keep wife, child-one and child-two collections scoped to their intended recipients.
- **Letters with future opening:** store a suggested date/milestone and enforce access on the server. A date label in the browser is not an access control.
- **Uploads:** use private storage buckets, signed upload URLs, file-size/type validation, malware scanning where appropriate, and signed download URLs with short expiry.
- **Administration:** require authenticated admin role for review, deletion, exports and family access management. Log sensitive actions.
- **Archive:** implement server-side export of database records and original media, plus a tested backup/restore process. Keep at least one independent backup.
- **QR code and permanent URL:** connect a domain you control, then generate the QR code pointing to that canonical URL. Keep domain renewal and ownership details with the family.

## Personalisation

Edit the placeholder name-free copy in `index.html`, replace the Unsplash image URLs with family-approved photographs, and update the page title and metadata. The site intentionally uses generic wording until the family supplies the person's name, dates and biography.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive visual design
- `app.js` — prototype interactions and local-only demo dashboard
