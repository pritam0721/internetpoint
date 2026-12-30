# Updates, offers and inquiries

## Without a database (how it works now)
Edit `data/updates.json`, commit and push. Vercel redeploys.

| Field | Meaning |
| --- | --- |
| `id` | Unique, used in links such as `/updates#pan-dob-proof` |
| `category` | `offer`, `notice`, `announcement` or `hours` |
| `title`, `body` | `{ "en": "...", "bn": "..." }`. Without `bn`, English is shown |
| `publishedAt` | ISO date. A future date stays hidden until then |
| `expiresAt` | Optional. The item disappears after this (use for offers) |
| `published` | `false` keeps it as a draft |
| `ticker` | `true` shows it in the news strip on the home page |
| `serviceId` | Optional id from `data/content.ts`, adds a Details button |

Note: this repository is public, so drafts in this file can be read by anyone.

The two `draft-` entries are not shown. `draft-hours` uses the hours on the Google listing:
check them, then set `"published": true`.

## With a database (for your admin panel)
1. Create a free project at supabase.com and run `supabase/schema.sql` in its SQL editor.
2. Add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_API_TOKEN` and `REVALIDATE_SECRET`
   in Vercel (see `.env.example`), then redeploy.
3. The site now reads updates from the database instead of the JSON file, so re-enter
   the items you want to keep. Inquiries are saved in the `inquiries` table.

## Tables
- `updates`: `id, category, title_en, title_bn, body_en, body_bn, publish_at, expires_at,
  published, show_in_ticker, service_id, created_at, updated_at`
- `inquiries`: `id, created_at, name, phone, service, message, lang, status`

Row level security is on with no public policies, so only the server can reach them.

## Endpoints
| Method and path | Auth | Purpose |
| --- | --- | --- |
| `GET /api/updates` | none | Live updates |
| `POST /api/inquiries` | none (rate limited) | Body: `name, phone, service, message, lang` |
| `GET /api/admin/updates` | admin token | All updates, including drafts |
| `POST /api/admin/updates` | admin token | Create (`category, title_en, body_en` required) |
| `PATCH /api/admin/updates/:id` | admin token | Change any field |
| `DELETE /api/admin/updates/:id` | admin token | Remove |
| `GET /api/admin/inquiries` | admin token | Latest 200 inquiries |
| `POST /api/revalidate` | revalidate secret | Refresh pages after editing in the Supabase dashboard |

Send the token as `Authorization: Bearer <token>`.

```bash
curl -X POST https://internetpoint.vercel.app/api/admin/updates \
  -H "Authorization: Bearer $ADMIN_API_TOKEN" -H "Content-Type: application/json" \
  -d '{"category":"offer","title_en":"Offer title","title_bn":"অফারের নাম",
       "body_en":"Details","body_bn":"বিবরণ","published":true,"show_in_ticker":true,
       "expires_at":"2027-01-31T23:59:00+05:30"}'
```

## Refreshing pages
Admin API changes call `revalidateTag("updates")` and `revalidatePath` for `/` and `/updates`,
so they appear on the next page load. Edits made any other way appear within 5 minutes,
or at once if you call `/api/revalidate`.

## Building the admin panel
Keep the token on the server: have the panel's own server actions call these endpoints
(or `lib/db.ts` followed by `refreshUpdates()` from `lib/admin-updates.ts`) behind a login
such as Supabase Auth. Never put the token or the database key in browser code.

## Alerts for new inquiries
Nothing notifies you by itself. Set `INQUIRY_WEBHOOK_URL` to send each inquiry to email or
a sheet, or check the table.

## WhatsApp
The number is `PHONE` in `data/content.ts`. Message wording is in `waLink()` in the same file.
These are ordinary `wa.me` links: no WhatsApp API key is needed.
