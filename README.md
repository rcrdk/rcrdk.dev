# rcrdk.dev

My personal website: portfolio, work history and skills, in English and Brazilian Portuguese. It also has a small game hidden in it.

**[Visit rcrdk.dev](https://rcrdk.dev)** · [Resume (EN)](https://rcrdk.dev/resume/ricardo-augusto-kowalski-resume-en.pdf) · [CV (PT-BR)](https://rcrdk.dev/resume/ricardo-augusto-kowalski-cv-pt-br.pdf) · [LinkedIn](https://linkedin.com/in/rcrdk)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/rcrdk/rcrdk.dev/blob/main/public/site-dark.png?raw=true">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/rcrdk/rcrdk.dev/blob/main/public/site-light.png?raw=true">
  <img alt="Home page of rcrdk.dev" src="https://github.com/rcrdk/rcrdk.dev/blob/main/public/site-light.png?raw=true">
</picture>

> [!TIP]
> There are 13 easter eggs to find, and each one gives you points. Are you ready to play? 👀

## ✨ What you get

- **Two languages:** every text exists in English and Portuguese. The first visit follows the browser's language.
- **Portfolio:** projects grouped by company, each one with its own page.
- **A hidden game:** tasks, points and a scoreboard. Progress stays in your browser, with no account.
- **Light and dark themes**, and entrance animations that respect reduced motion.
- **A version for AI assistants:** [llms.txt](https://rcrdk.dev/llms.txt) has the full profile in plain text.

## 🏗️ Architecture

```mermaid
flowchart LR
  Visitor([Visitor]) --> Proxy[Proxy<br/>picks the language]
  Proxy --> Pages[Static pages<br/>EN and PT-BR]
  Content[(Content in the repo<br/>data and messages)] --> Pages
  Visitor -- analytics events --> Send["/api/send<br/>validates and forwards"]
  Send --> Umami[Umami]
```

| Folder           | What it has                         |
| ---------------- | ----------------------------------- |
| `src/app`        | Pages, layouts and API routes       |
| `src/components` | Shared UI, animations and the game  |
| `src/data`       | Projects, skills and game tasks     |
| `src/i18n`       | Language routing and all the texts  |
| `src/schemas`    | Zod schemas for outside data        |
| `src/config`     | Links, metadata and structured data |

## 🧠 Technical decisions

- **No CMS.** Content is typed code in the repository, so TypeScript checks it and each change goes through a pull request.
- **Static pages, refreshed daily.** Pages are generated at build time for both languages. They are rebuilt once a day because some texts count years of experience.
- **The game costs little to non-players.** Its heavier parts, such as the screensaver, are only downloaded when they are needed.
- **Saved progress is not trusted.** Zod validates what comes from the browser's storage, and unknown tasks are dropped.
- **Analytics through the site's own domain.** The browser never calls Umami directly. The API route validates each event before it forwards it.
- **Security headers.** A content security policy limits scripts and requests to the site itself, and other sites cannot embed it in a frame.

## 🛠 Tech stack

![Next.js 16](https://img.shields.io/badge/Next.js%2016-05122A?style=flat&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React%2019-05122A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-05122A?style=flat&logo=typescript&logoColor=3178C6)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS%204-05122A?style=flat&logo=tailwindcss&logoColor=06B6D4)
![Radix UI](https://img.shields.io/badge/Radix%20UI-05122A?style=flat&logo=radixui&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-05122A?style=flat&logo=framer&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-05122A?style=flat&logo=reactquery&logoColor=FF4154)
![Zod](https://img.shields.io/badge/Zod-05122A?style=flat&logo=zod&logoColor=3E67B1)
![next-intl](https://img.shields.io/badge/next--intl-05122A?style=flat)
![Vercel](https://img.shields.io/badge/Vercel-05122A?style=flat&logo=vercel&logoColor=white)

It also uses the React Compiler. ESLint, Prettier, commitlint and type checks run in Git hooks.

## ⚙️ Get started

You need Node.js 20.9 or later and pnpm.

```bash
git clone https://github.com/rcrdk/rcrdk.dev.git
cd rcrdk.dev
pnpm install
cp .env.example .env
```

Fill in the three `LASTFM_*` variables in `.env`. Any text works, because the section that uses them is currently off. Then start the site and open http://localhost:3000:

```bash
pnpm dev
```

| Command             | What it does                     |
| ------------------- | -------------------------------- |
| `pnpm build`        | Production build                 |
| `pnpm typecheck`    | Type check                       |
| `pnpm lint`         | ESLint                           |
| `pnpm format:check` | Prettier, without changing files |

## 💙 Credits

- [React Bits](https://www.reactbits.dev/): base for the animated content, animated text and cursor components.
- [React DVD Screen Saver](https://github.com/samuelweckstrom/react-dvd-screensaver): adapted for the screensaver.
- [React Haiku](https://www.reacthaiku.dev/): some hooks, and the base for one of mine.
- [Canvas Confetti](https://github.com/catdad/canvas-confetti): everybody loves confetti.
- One more library is missing from this list, because it would spoil an easter egg. 🤫

## 📄 License

The source code is under the [MIT License](LICENSE). Texts, photos, logos, audio and project images are not included and may not be reused without permission. Third-party code keeps its own license: see the [third-party notices](THIRD-PARTY-NOTICES.md) and, for `.claude/`, the [agent-kit credits](.claude/skills/rcrdk-licenses.md).
