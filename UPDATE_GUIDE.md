# 🎀 Bella's Archive Update Guide

Here is how to update your application across all platforms.

## 1. 🏗️ Build the Project (First Step)
Before updating Chrome or Netlify, you must create the production version of your code.
Open your terminal and run:

```bash
npm run build
```

This will create/update a folder named `dist` in your project directory. This `dist` folder contains your finished app.

---

## 2. 🧩 Update Chrome Extension
1. Open Google Chrome and go to **`chrome://extensions`**.
2. Make sure **Developer Mode** (top right switch) is **ON**.
3. Find "Bella's Reading Archive" in your list.
4. Click the **Refresh (⟳) icon** on the card.
   * *If you haven't loaded it yet:* Click **Load Unpacked** -> Select the `dist` folder from your project.

**Test it:** Click the extension icon in your toolbar. It should show the new "Cozy Stationery" theme!

---

## 3. 🌐 Update Netlify (Web Version)
### Option A: Drag & Drop (Easiest)
1. Go to your [Netlify Dashboard](https://app.netlify.com/).
2. Click on your site (`bellareadingarchive17`).
3. Go to the **Deploys** tab.
4. Drag and drop your **`dist`** folder into the "Drag and drop your site output folder here" area.

### Option B: Git (Automatic)
If your project is connected to GitHub:
```bash
git add .
git commit -m "Update to Cozy Strawberry Theme 🍓"
git push
```
Netlify will detect the push and automatically redeploy within a minute.

---

## 4. ⚡ Supabase (Database)
We have added new fields (`category`, `imageUrl`, `note`) to the app. Ensure your database allows them.

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Open the **SQL Editor** (Entry icon on the left).
3. Run this command to ensure all columns exist:

```sql
-- Add new columns if they don't exist
ALTER TABLE reading_list ADD COLUMN IF NOT EXISTS category text DEFAULT 'general';
ALTER TABLE reading_list ADD COLUMN IF NOT EXISTS image_url text;
ALTER TABLE reading_list ADD COLUMN IF NOT EXISTS note text;
```

4. Click **Run**. If it says "Success" (or if columns already existed), you are good to go!
