# Team Tasks: Daboba Kearny Mesa Redesign

**Rules:** only edit **your** files · work on **your** branch · commit from **your** GitHub account · commit after every small step (4+ commits each).

| Role | Branch | Your files | Build this |
|---|---|---|---|
| Project Manager | `name-overview` | `index.html` | Project overview: business, 3 problems, features, team, AI summary. Also: repo, merging PRs, Netlify, slides. |
| Analyst | `name-visit-faq` | `visit.html`, `js/faq.js` | Google Map embed + clickable FAQ **(interactive feature 2)**. Also: the 3 problems + screenshots. |
| Designer | `name-homepage` | `home.html`, `css/styles.css`, `js/animations.js` | Real drinks, prices, photos and text on the homepage. Tweak the look and animations. |
| Developer | `name-menu-filter` | `menu.html`, `js/menu.js` | Menu with search + category filter **(interactive feature 1)**. |
| Content Specialist | `name-drink-builder` | `order.html`, `js/order.js` | Drink builder with live price + demo order form **(technology enhancement)**. Also: proofread everything. |

Only 4 people? The Analyst also takes the drink builder.

## How to work (GitHub Desktop)
1. Make sure the top bar shows **your branch**.
2. **Branch → Update from main**.
3. Edit in VS Code. Preview: right-click your page → **Open with Live Server** (install the "Live Server" extension).
4. Write a summary → **Commit** → **Push origin**. Repeat often.
5. Done? **Create Pull Request**. The PM merges it.

**Good commit messages:** `Add category filter buttons` · `Make FAQ open on click` · `Fix drink builder total on mobile`

## Tips
- Add `class="reveal"` to anything you want to fade in on scroll.
- Copy card styles from `home.html` (`.card`, `.tag`, `.price`, `.drink-art`).
- Delete the dashed `.todo` boxes once you replace them.

## AI prompt to start with
> I'm building `menu.html` for a school redesign of a boba shop website. Plain HTML, CSS, and JavaScript only. The shared CSS has `.card`, `.grid`, `.tag`, `.btn`, `.btn-gold`. Help me build [my feature] step by step and explain each part simply so I can present it.

Then **test it**, **read every line**, and **log it in AI-USE.md**.

## Be ready to answer
1. What does your feature do, and which customer problem does it fix?
2. What happens in your JavaScript when the user clicks or types?
3. What did AI write, and what did you change?
