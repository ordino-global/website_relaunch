# Ordino

Marketing site for Ordino, Virtual Queueing and capacity management for theme parks, water parks, sports venues and cultural attractions.

The brand is unchanged: the orb logo, the Silka typeface, and the existing palette (navy `#1C244B`, amber `#FCB140`, coral `#F15D3E`, magenta `#DC237C`, plum `#7A297A` / `#92278F`). Home covers the guest day, the three modes and the venue types. `/pricing` explains the SaaS model without a public rate card. `/developer` explains the API-first fit. `/privacy` carries the company privacy policy.

Copy lives in `src/content`. Pages read from those files.

## Quick start

You need [Git](https://git-scm.com/downloads) and [Node.js 20 or newer](https://nodejs.org/). Node 22 is fine.

```bash
git clone https://github.com/ordino-global/website_relaunch.git
cd website_relaunch
npm install
npm run dev
```

Then open [http://127.0.0.1:3847](http://127.0.0.1:3847).

On Windows, run the same commands in PowerShell or Command Prompt. Leave that window open while you review. Stop the server with `Ctrl+C`.

More detail, including what to look at and common problems, is in [QUICKSTART.md](QUICKSTART.md).

## Pages

| Page | URL |
| --- | --- |
| Home | http://127.0.0.1:3847/ |
| Pricing | http://127.0.0.1:3847/pricing |
| Developers | http://127.0.0.1:3847/developer |
| Privacy | http://127.0.0.1:3847/privacy |

## Contact

The demo form opens the visitor’s email app addressed to contact@ordino.global. It does not store the message.

Silka is the brand webfont already used on ordino.global. The files in `public/fonts` are those webfonts.
