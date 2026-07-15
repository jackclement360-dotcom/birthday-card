# 💌 A Digital Birthday Card

A beautiful, interactive birthday card website — built with plain HTML, CSS,
and vanilla JavaScript. No frameworks, no build tools, works offline, and
hosts for free on GitHub Pages.

## 📁 What's in the project

```
birthday-card/
├── index.html          ← the page structure (rarely needs editing)
├── css/
│   └── styles.css      ← all the styling & animations
├── js/
│   ├── config.js       ← ✏️ ALL EDITABLE TEXT LIVES HERE
│   └── script.js       ← page transitions & effects
├── assets/
│   ├── gift-photo.jpg  ← 🖼️ replace with your own photo
│   └── music.mp3       ← 🎵 (optional) add this yourself for music
└── README.md
```

---

## ✏️ 1. How to customize the text

**Everything** you'd want to change is in one file: **`js/config.js`**.

Open it in any text editor (TextEdit, Notepad, VS Code…). You'll see clearly
labelled sections for each page:

- the landing title and button
- the Page 1 birthday message (each string = one paragraph)
- the 8–10 "Things I Love About You" reasons
- the letter (marked with `📝 REPLACE THIS LETTER` — each string = one paragraph)
- the birthday wishes
- the final page heading and subtext

Edit any text **between the quotes**, keep the quotes and commas, save, and
refresh the page. You can add or remove items from any list (reasons,
memories, wishes, paragraphs) — the layout adapts automatically.

> ⚠️ If you want an apostrophe inside double quotes you're fine ("you're").
> Just don't delete the quotes or commas that wrap each entry.

---

## 🖼️ 2. How to replace the final photo

1. Pick your photo (any normal JPG works; portrait orientation looks best).
2. Rename it to exactly: **`gift-photo.jpg`**
3. Drop it into the **`assets/`** folder, replacing the placeholder.

That's it — the site crops and frames it automatically. If the file is
missing, the card shows a gentle "add your photo" note instead of a broken
image.

---

## 🎵 3. How to add optional background music (off by default)

1. Save your song as **`assets/music.mp3`**.
2. In **`index.html`**, find the `🎵 OPTIONAL BACKGROUND MUSIC` comment near
   the bottom and uncomment this line (remove the `<!--` and `-->`):
   ```html
   <source src="assets/music.mp3" type="audio/mpeg" />
   ```
3. In **`js/config.js`**, set:
   ```js
   ENABLE_MUSIC: true,
   ```
   You can also adjust `MUSIC_VOLUME` (0.0 – 1.0).

The music starts softly when she opens the gift on the final page.
(Browsers only allow audio after a click, which the "🎁 Open Your Gift"
button provides.)

---

## 🚀 4. How to publish on GitHub Pages (free)

### First time only: create a GitHub account
Go to [github.com](https://github.com) and sign up (free).

### Step 1 — Create a repository
1. Click the **+** in the top-right corner → **New repository**.
2. Name it anything, e.g. `birthday-card`.
3. Keep it **Public** (required for free GitHub Pages).
4. Click **Create repository**.

### Step 2 — Upload the project
The no-command-line way:
1. On your new repository page, click **uploading an existing file**
   (or **Add file → Upload files**).
2. Drag in **the contents** of the `birthday-card` folder — that is,
   `index.html`, `README.md`, and the `css`, `js`, and `assets` folders
   (drag the folders themselves; GitHub keeps the structure).
   > Important: `index.html` must end up at the **top level** of the
   > repository, not inside a `birthday-card/` subfolder.
3. Click **Commit changes**.

*(Comfortable with git instead? `git init`, commit, and push this folder
to the repository — same result.)*

### Step 3 — Turn on GitHub Pages
1. In the repository, go to **Settings → Pages** (left sidebar).
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, select **main** and **/ (root)**, then click **Save**.
4. Wait 1–2 minutes, then refresh the page. You'll see your live URL:
   ```
   https://YOUR-USERNAME.github.io/birthday-card/
   ```

### Step 4 — Send her the link 💝
Test it on your phone first — the card is fully responsive.

**Updating later:** edit the files, then upload them again the same way
(GitHub replaces them). The site refreshes within a minute or two.

---

## 💡 Notes & tips

- **Works offline:** open `index.html` directly in a browser — everything
  runs locally. (Google Fonts load when online; offline, the card falls
  back to elegant built-in fonts automatically.)
- **Back button:** works naturally — each page has its own URL, so she can
  go back and re-read any page.
- **Reduced motion:** if a visitor's device asks for less animation, the
  card respects that automatically.
- **Colours:** want a different palette? The colours are defined once at
  the top of `css/styles.css` under `:root`.

Made with ❤️
