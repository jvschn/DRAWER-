# DRAWER$

*Your home is a portfolio. Stop letting it depreciate.*

Snap a room and the AI finds each item, prices it for the Singapore second-hand market, and suggests the best next life for it: sell, fix & sell, swap, give away or recycle.

## Run it

```powershell
py -m pip install anthropic
py server.py
```

Open http://localhost:8000. The server also prints a link for phones on the same Wi-Fi.

### 1. AI (free with Gemini)
1. Go to https://aistudio.google.com, sign in with a Google account, and click **Get API key**. No credit card is needed for the free tier.
2. Paste the key into `.env` (copied from `.env.example`; git ignores it):
   ```
   GEMINI_API_KEY=...
   ```
3. Restart `py server.py`. It should print `AI: connected to Gemini (gemini-3.5-flash-lite, free tier)`.

Good to know: the free tier has daily limits (the app shows "free AI limit is used up" when you hit one). On the free tier, Google may use what you send, including room photos, to improve its products.

Prefer Claude? Leave `GEMINI_API_KEY` empty and set `ANTHROPIC_API_KEY` instead (paid). With neither, the app runs in a clearly labelled **demo mode**.

### 2. Supabase (sync across devices)
1. Create a project at https://supabase.com.
2. **SQL Editor → New query**: paste all of `supabase/schema.sql` and click **Run**. This creates the tables, security rules, live updates, a private `photos` bucket and 3 example listings.
3. **Authentication → Sign In / Providers**: make sure **Email** is on (it is by default). Anonymous sign-ins are not needed: guests use the app without an account.
4. **Authentication → URL Configuration**: set **Site URL** to `http://localhost:8000` and add each address you open the app from (for example `http://192.168.1.23:8000`) to **Redirect URLs**.
5. Put the **Project URL** and **anon / publishable key** from **Project Settings → API** in `.env`:
   ```
   SUPABASE_URL=https://xxxx.supabase.co
   SUPABASE_ANON_KEY=eyJ...   # the anon key, never the service_role key
   ```
6. Restart `py server.py`. It should print `Sync: Supabase`.

**Guests and accounts:** anyone can open the app, scan their home, get advice, see their Impact and browse the Market without signing in. Their stuff stays on that device. Selling, offers, chats, Deals, wishlists, ratings and the leaderboard need sign-in: tap any of them (or ⚙️ Settings) and sign in. Two ways: **email + password** (tap *Create account*; with *Confirm email* turned off in Supabase → Authentication → Sign In / Providers → Email, the account works instantly and no email is sent, so made-up emails like `buyer@test.com` are fine for testing), or *Email me a code instead* for a password-free link or code. Anything scanned as a guest is moved into the account. On another device, sign in with the same email and your stuff, photos and history follow you.

**What the security rules do:** only the seller can edit their listing. Only the buyer and seller can see an offer or chat. A seller can't change a buyer's price. Ratings are only accepted from a completed deal. Your inventory and photos are private to your account.

## Demo script

1. **Try an example home**: 9 items appear right away, with no sign-in.
2. **Scan**: tap "Use the example room photo" (or upload a photo if AI is connected). Dots pop in on the photo and the list fills below.
3. Tap the **iPhone**, then **Done! I sold it**: confetti, a coin sound, and Impact updates.
4. Open the **MacBook** and tap **Post it on the DRAWER$ Market**.
5. On a **second device** (with Supabase), or in a **second browser tab** (local mode: ⚙️ Settings → **+ New**), open the listing and **Send offer**.
6. Back in tab 1, the **My deals** badge appears. Accept the offer and pick an MRT meet-up. The listing is now **Reserved**. Tap **Mark as sold**.
7. In tab 2, tap **I collected it**, then rate the seller.

## How it's built

- `server.py`: Python standard-library server plus the Anthropic SDK proxy. Every AI number is clamped and validated, and replies must be JSON only.
- `public/`: a vanilla-JS PWA with no build step (`app.js` holds the screens, `store.js` the data and decision logic, `data.js` the example data and Singapore places).
- **Data:** `store.js` has two backends behind one API. With Supabase configured, everything syncs through Supabase (Postgres + Realtime + Storage + Auth), with a local copy for instant loading and offline viewing. Without it, data stays in the browser and tabs sync with each other.
