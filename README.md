# Wafica Design Studio — Website

The website for **Wafica Design**, a luxury wedding and event design studio in Beirut, Lebanon.

Built with [TanStack Start](https://tanstack.com/start) (React 19), Tailwind CSS, and Vite.

---

## 🚀 Running the site on your own computer

These instructions are written for a **complete beginner** — no coding experience needed.
Just follow each step in order, copying and pasting the commands exactly.

You'll be using the **Terminal**, an app that lets you type commands.

- **On a Mac:** Press `Cmd (⌘) + Space`, type **Terminal**, and press `Enter`.
- **On Windows:** Press the `Windows` key, type **PowerShell**, and press `Enter`.

When a step says "run this command," copy the line, paste it into the Terminal, and press `Enter`.

---

### Step 1 — Install the tools (one time only)

This project needs two free tools: **Git** (to download the code) and **Bun** (to run the website).

#### Install Git

- **Mac:** In the Terminal, run this and follow the prompt:
  ```bash
  xcode-select --install
  ```
  (If it says it's "already installed," great — skip ahead.)
- **Windows:** Download and install it from **https://git-scm.com/download/win** — click "Next" through the installer, accepting all the defaults.

#### Install Bun

- **Mac:** Run this in the Terminal:
  ```bash
  curl -fsSL https://bun.sh/install | bash
  ```
- **Windows:** Run this in PowerShell:
  ```powershell
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```

After it finishes, **close the Terminal window and open a new one** so the new tools are recognized.

> ✅ To check it worked, run `bun --version`. If you see a number (like `1.3.12`), you're good.

---

### Step 2 — Download the code

Run these two commands. The first downloads the project; the second moves you into its folder.

```bash
git clone https://github.com/telsaabii/wds.git
cd wds
```

---

### Step 3 — Install the project's pieces

This downloads everything the website needs to run. It may take a minute or two.

```bash
bun install
```

---

### Step 4 — Start the website

```bash
bun run dev
```

You'll see a message like this:

```
  ➜  Local:   http://localhost:8080/
```

Open your web browser (Chrome, Safari, etc.), type **http://localhost:8080** into the address bar,
and press `Enter`. **The Wafica Design site will appear!** 🎉

---

### Stopping & restarting

- **To stop the website:** Click on the Terminal and press `Ctrl + C`.
- **To start it again later:** Open the Terminal, then run:
  ```bash
  cd wds
  bun run dev
  ```
  (You only ever do Steps 1–3 once. After that, starting it is just `cd wds` then `bun run dev`.)

---

## 🆘 Troubleshooting

| Problem | Fix |
| --- | --- |
| `command not found: bun` | Close the Terminal and open a fresh one, then try again. If it still fails, re-run the Bun install command from Step 1. |
| `command not found: git` | Git didn't install. Repeat the Git step above. |
| The browser page won't open | Make sure the Terminal still shows it running (Step 4) and that you typed the address exactly: `http://localhost:8080` |
| "Port 8080 is already in use" | The site is already running in another Terminal window. Either use that one, or close it and try again. |

Still stuck? Take a screenshot of the Terminal and send it over.

---

## 🧑‍💻 For developers

```bash
bun install      # install dependencies
bun run dev      # start the dev server (http://localhost:8080)
bun run build    # production build
bun run preview  # preview the production build
bun run lint     # run ESLint
```

**Tech stack:** TanStack Start · React 19 · Tailwind CSS v4 · shadcn/ui (Radix) · Vite · TypeScript.

**Project layout:**

```
src/
  routes/        Pages (index, about, services, portfolio, contact)
  components/     UI + site components (Nav, Footer, WhatsAppIcon, …)
  lib/site.ts     Shared site config: contact links, nav, images/video
  assets/         Images and the hero video
```
