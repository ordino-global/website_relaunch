# Quick start

Use this to run the Ordino marketing site on your own machine and review it in the browser. You do not need API keys, a database, or any `.env` file.

## 1. Install the tools

1. Install [Git](https://git-scm.com/downloads).
2. Install [Node.js 20 or newer](https://nodejs.org/). The LTS installer is enough. This also installs `npm`.

Check both are available:

```bash
git --version
node --version
npm --version
```

`node --version` should print `v20` or higher.

## 2. Get the site

```bash
git clone https://github.com/ordino-global/website_relaunch.git
cd website_relaunch
npm install
```

If the folder is already on the machine:

```bash
cd website_relaunch
git pull
npm install
```

## 3. Start the local server

```bash
npm run dev
```

Wait until the terminal says the server is ready, then open:

**http://127.0.0.1:3847**

Leave the terminal window open while you review. Stop the server with `Ctrl+C`.

## 4. What to review

- Home: http://127.0.0.1:3847/
- Pricing: http://127.0.0.1:3847/pricing
- Developers: http://127.0.0.1:3847/developer
- Privacy: http://127.0.0.1:3847/privacy

The header **See a live demo** button jumps to the contact form at the bottom of the home page.

## If something goes wrong

**`git`, `node`, or `npm` is not recognised**  
Close the terminal, reopen it, and try again. If it still fails, reinstall Git or Node.js and make sure they are on PATH.

**Port 3847 is already in use**  
Another copy of the site is already running. Open http://127.0.0.1:3847, or stop the other process and run `npm run dev` again.

**The page loads but clicks do nothing**  
Use `http://127.0.0.1:3847`, not a different host name. Refresh once after the server has finished starting.

**You want the latest copy**  
Stop the server, then:

```bash
git pull
npm install
npm run dev
```
