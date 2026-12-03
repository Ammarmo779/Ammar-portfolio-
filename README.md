# Ammar Mohammed — Video Editor Portfolio

A static portfolio website (HTML, CSS, JavaScript — no build step) with a showreel,
five project sections (AI Reels, UGC Reels, Advertisements, Reels, Teasers & BTS),
client logos, client feedback, services and contact links.

## Folder structure

```
index.html          the page (all text lives here)
css/style.css       styles and colours (baby blue, white, navy)
js/main.js          counters, theme toggle, video players, section pages
assets/videos/      the showreel and project videos (.mp4)
assets/images/      portrait, video covers, client logos, feedback screenshots
.nojekyll           tells GitHub Pages to serve the files as they are
```

## Publish it on GitHub Pages

1. Create a new repository on GitHub (for example `portfolio`).
2. Upload everything in this folder to the repository root, keeping the folders.
   Easiest options: **GitHub Desktop**, or Git on your computer:
   ```
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/portfolio.git
   git push -u origin main
   ```
   (The browser upload on github.com accepts files up to 25 MB; the largest video here is 17 MB.)
3. In the repository go to **Settings → Pages**, choose **Deploy from a branch**,
   select **main** and **/ (root)**, then **Save**.
4. After a minute your site is live at `https://YOUR-USER.github.io/portfolio/`.

## Edit the site

- **Text, links and numbers:** open `index.html` and change them (search for the text you want).
  The counters (300 videos, 50 clients) are the `data-to="..."` values.
- **Colours and fonts:** `css/style.css` (the variables at the top).
- **Replace a video or image:** put the new file in `assets/videos/` or `assets/images/`
  with the same name, or change the path in `index.html`.
- **Add a project:** copy one `<div class="proj ...">` block inside a section's `<dialog>`
  and change its video, cover and text.

Keep each video under 100 MB (GitHub's file limit); under 25 MB lets you upload from the browser.

## Preview on your computer

```
python -m http.server 8000
```
then open http://localhost:8000

---

## بالعربي

1. اعمل Repository جديد على GitHub وارفع كل محتويات الفولدر ده (بنفس الفولدرات).
2. من **Settings → Pages** اختار **Deploy from a branch** ثم **main** و **/ (root)** ثم **Save**.
3. بعد دقيقة الموقع يشتغل على `https://اسم-المستخدم.github.io/اسم-الريبو/`.
4. لتعديل أي نص أو لينك أو رقم: افتح `index.html` وعدّله. الصور والفيديوهات في فولدر `assets`.
