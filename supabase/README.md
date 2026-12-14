# Supabase setup (admin panel)

The website and the admin panel at `/admin` store everything in Supabase:
enquiries, visitor stats, tour and article edits, SEO titles/descriptions, image
replacements and alt text, and uploaded images (Storage bucket `media`).

## 1. Create the tables

Supabase Dashboard → **SQL Editor** → New query → paste all of [`schema.sql`](schema.sql) → **Run**.

It is safe to run again after changes.

## 2. Create an admin login

1. Dashboard → **Authentication → Users → Add user → Create new user**.
   Enter the email and a strong password, and tick **Auto Confirm User**.
2. Give that user admin access. In the SQL Editor run (with their email):

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'name@example.com';
   ```

Repeat for each staff member. To remove someone's access:

```sql
delete from public.admin_users
where user_id = (select id from auth.users where email = 'name@example.com');
```

Recommended: Dashboard → **Authentication → Sign In / Providers → Email** → turn
**off "Allow new users to sign up"**. Only accounts listed in `admin_users` can use
the admin panel either way, but this stops strangers from creating accounts.

## 3. Environment variables

In `.env.local`, and in the hosting provider's environment settings (Netlify → Site
configuration → Environment variables):

```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Only the publishable key is needed. Row Level Security limits what it can do.
Never put the secret key in a `NEXT_PUBLIC_` variable.

## What the admin can do

| Section | What it changes |
| --- | --- |
| Enquiries | Contact-form enquiries: read, set status, reply, delete |
| Tours & prices | Prices per party size, "was" prices (discount badge), images, itinerary; new tours |
| Travel news | Write, edit and hide articles on the News & Offers page |
| SEO | Meta title + description for every page, tour and article |
| Images & alt text | Replace any site image and set its alt text |
| Website traffic | Cookieless visitor stats |

Public pages are cached. Saving in the admin rebuilds them, so changes appear on the next page load.
