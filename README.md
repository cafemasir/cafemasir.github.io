# Cafe Masir public menu

GitHub Pages serves the existing React menu. The browser displays the published
catalog and product photographs from Supabase through public read permissions.
CafePOS is the sole writer and synchronizes new photos before committing a
complete menu in one database write. Sales, table bills and receipts remain in
the local POS database.

## One-time setup

### Supabase

1. In the café owner's Supabase project, run
   `supabase/migrations/202611250001_cafe_menu.sql` once in SQL Editor. This
   creates the public catalog and photo bucket, plus an allowlist for the POS
   publisher. Keep the Data API enabled with `public` exposed. Keep
   `cafe_menu_private` out of the exposed schemas.
2. In **Authentication → Users**, create a dedicated email/password user,
   confirm it in the dashboard, and give it a strong unique password. Copy
   that user's UUID. Since this site does not need customer accounts, disable
   public sign-ups if this is a dedicated project.
3. Allowlist exactly that user in SQL Editor, replacing the placeholder.

   ```sql
   insert into cafe_menu_private.publishers (user_id)
   values ('REPLACE_WITH_THE_PUBLISHER_USER_UUID');
   ```

4. Copy the project URL and the **publishable** API key
   (`sb_publishable_…`). No service-role or secret key is needed. The
   allowlist controls writes even for authenticated users. The bucket serves known
   public photo URLs and the policy allows the publisher to upload only immutable
   JPEG filenames in that bucket. Keep prior photos if existing pages may still
   need their URLs.

### GitHub Pages

1. Put the website source at the root of the intended GitHub repository
   on `digital-menu-v1.1`. This project uses a branch-specific workflow and
   does not require merging into `main`.
2. In **Settings → Pages**, choose **GitHub Actions** as the source. In the
   repository's **Settings → Secrets and variables → Actions → Variables**,
   set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` to the public values.
3. Check the `github-pages` deployment environment under **Settings →
   Environments**. If it is restricted to the default or protected branch,
   allow the selected branch `digital-menu-v1.1`.
4. Push the branch after configuration. The workflow builds and deploys after
   a push to that branch. If the workflow also appears under **Run workflow**,
   select that same branch. If GitHub does not offer manual dispatch because
   the workflow is absent from the default branch, use the branch push trigger.
5. Copy the precise HTTPS deployment URL, including its repository path if
   applicable. Configure that URL and the Supabase settings in CafePOS, as
   described in the POS README. Enter the publisher password through the POS.
6. After the first successful publication, check the site on a phone. Change
   an item in CafePOS, then reload the site. Check that the last published menu
   remains available after closing CafePOS. Export and scan the QR from
   **منوی آنلاین → ذخیره کد QR** before printing. Menu updates use the same QR
   as long as the public URL stays the same.

### Local builds

`npm ci` followed by `npm run dev` or `npm run build` uses the supplied sample
menu. To build for a deployed repository path, set `PAGES_BASE_PATH` to a value
such as `/cafe-masir` and set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` before running `npm run build:pages`. GitHub
Actions supplies these automatically. The live bundle reads Supabase, refreshes
while the page is visible, and starts with an empty menu until CafePOS publishes.
