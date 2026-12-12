# stoptrashtalking.org

**GG means good game. Not "get good."**

We kept seeing the same thing after every match — someone types "ez" or worse, and half the lobby just goes quiet. This site is our small pushback against that. It's one static page with a simple request: be competitive, not cruel. There's a person behind every username, and most people are just here to have fun for an hour.

![The site on a laptop](docs/mockup-laptop.jpg)

## What's on the site

- `/` — the manifesto itself. Why trash talk sticks, the same lobby with two different endings, and a few swaps worth making ("uninstall" -> "rematch?").
- `/server/` — a guide page for Discord servers. If you were sent this link from a server's #rules or #welcome channel, that server has drawn a line at trash talk. The page explains what that means for members, and how owners can make the rule visible. There's also a little tool there: paste a Discord webhook URL and it posts the announcement straight into your channel.
- 7 languages: English (default), Türkçe, Deutsch, Português, Français, العربية (RTL) and Русский. You can switch from the menu, or just use the paths (`/tr/`, `/ar/`, ...).
- No accounts, no cookies, no analytics. It's a static site — there's nothing to sign up for and nothing tracking you around.

## Run it locally

You need Node 20+.

```bash
npm install
npm run dev    # dev server on http://localhost:3000
npm run build  # static export into out/
```

The `out/` folder is the whole site. Drop it on any static host (GitHub Pages, Netlify, your own server, whatever) and you're done.

## Deploy it yourself

Two one-command paths are already set up, both free:

### Cloudflare Workers

You just need a (free) Cloudflare account.

```bash
npm install
npx wrangler login
npm run deploy:cf
```

That builds the site and uploads `out/` to Cloudflare. You get a `*.workers.dev` URL — something like `https://stoptrashtalking.<your-subdomain>.workers.dev`. The config lives in `wrangler.jsonc` if you want to change the worker name or add a custom domain later (in the dashboard: Workers & Pages → `stoptrashtalking` → Settings → Domains & Routes).

Want to try it locally first? `npm run preview:cf` does the same build and serves it on your machine.

### Vercel

Push the repo to GitHub and import it at [vercel.com/new](https://vercel.com/new). `vercel.json` already tells Vercel the build command and output directory, so there's nothing to configure. Or from the CLI:

```bash
npx vercel --prod
```

## Plugins are next

This site is step one. I'm working on small plugins that bring the same idea into actual games and communities — starting with Discord, then Minecraft server plugins, and Roblox stuff after that. Basically tools that help keep a chat competitive without letting it turn cruel: filters for the worst offenders, gentle nudges instead of instant kicks, that kind of thing.

Nothing is published yet, and I don't want to promise exact features before they exist. When the first one is ready, it'll be linked from here.

## Translations

The site copy lives in `lib/locales/` — one file per language, all typed against `lib/types.ts`. If you spot a mistake or want to add a language, a pull request is very welcome. I'd rather have a slightly imperfect translation than none at all; just keep the tone casual, like the English version.

## License

MIT. Do whatever you want with it, just keep the copyright notice.

---

Made by [dotgist](https://github.com/dotgist) with ♥
