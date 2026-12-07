# AI Prompts for Each Role

How to use:
1. Find your role below.
2. Click the copy icon on the top-right of your prompt box.
3. Paste it into your AI tool (ChatGPT, Claude, Copilot Chat…).
4. When it asks, paste in the current contents of your file(s).
5. Log what you used in your section of AI-USE.md.

## Analyst: FAQ + map · website problems

```text
PROJECT CONTEXT
I'm a college student in MIS 481. My team of 5 is acting as a digital consulting firm. We're redesigning the website of a local boba shop: Daboba Kearny Mesa (4411 Mercury St, Suite 105B, San Diego, CA 92111 · (858) 268-1168 · Instagram @daboba_kearnymesasd · current site: https://www.dabobakearnymesa.com/). This is an academic concept site, NOT the official website.
Project rules: keep the academic disclaimer in the footer; any form is demo-only; never collect payment or personal data; use original, licensed, or AI-generated images (don't copy the shop's photos).

HOW I'M GRADED
Each student is graded on their own GitHub branch: meaningful, frequent commits with clear messages, a pull request, and whether I can explain my own code in a live presentation. So I must UNDERSTAND everything you write.

TECH SETUP (already built; don't change the stack)
- Plain HTML, CSS, and JavaScript only. No React, no npm, no build tools, no frameworks, no new libraries.
- Hosted on Netlify from our GitHub repo. It updates automatically when changes are merged into main.
- 5 pages: index.html (project overview), home.html (homepage), menu.html (full menu), specials.html (specials + quiz), visit.html (hours, map, FAQ).
- Shared files I must NOT edit (unless I'm the Designer): css/styles.css, js/main.js (phone menu + header), js/animations.js.
- Every page loads GSAP 3.13 + ScrollTrigger + Lenis (smooth scrolling) from a CDN, then js/main.js, js/animations.js, then that page's own script.
- Animations: any element with class="reveal" starts hidden (GSAP sets an inline opacity: 0) and fades up when scrolled into view. If my JavaScript shows/hides or adds elements, the shown elements may need gsap.set(el, { opacity: 1, y: 0 }) and then ScrollTrigger.refresh(). Always check that window.gsap / window.ScrollTrigger exist first.
- Design: cozy café look. CSS variables: --green #0e4a2f, --green-dark #08311f, --cream #f7f1e7, --paper #efe4d2, --card #fffaf2, --gold #e0a93b, --gold-soft #f6deac, --brown #7a4b2a, --muted #6b6357, --radius (22px), --shadow. Fonts: var(--serif) = Fraunces (headings), var(--sans) = DM Sans (body).
- Ready-made CSS classes: .container, .section, .section-alt (beige band), .section-head (centered heading block), .eyebrow (small gold label), .grid (responsive card grid), .split (2 columns, 1 on phones), .card, .tag / .tag-gold / .tag-leaf (pill labels), .prices (use <span><small>M</small>$4.95</span>), .btn with .btn-gold / .btn-green / .btn-outline, .chips + .chip (+ .active), .panel (green rounded box), .todo (dashed placeholder box: delete it when replaced), .reveal.
- Drink drawings: <svg class="cup" style="color:#b07a4f"><use href="#cup"/></svg>. Kinds: #cup (milk tea with pearls), #cup-foam (cheese foam), #cup-fruit (fruit tea), #cup-frappe (blended). The color sets the drink color. Give it a width/height when used outside the existing frames.

HOW TO HELP ME
1. Teach as you go: explain each part in plain English, like I'm a beginner.
2. Work in small steps. After each step: tell me how to test it (VS Code "Live Server" extension), then tell me to commit and push in GitHub Desktop and give me a short commit message (e.g. "Add FAQ questions"). I want at least 5 commits.
3. Only change MY files (listed below). If something needs a shared file changed, tell me to ask the Designer.
4. Put my CSS in my own CSS file and link it in my page's <head> right after css/styles.css.
5. Keep code short, simple, and well-commented. It must work on phones (375px wide) and with a keyboard.
6. When we're done, give me: (a) a row for our AI-USE.md log (Tool | What I asked for | What I tested or changed myself), (b) a 1-minute script explaining my feature and code for our presentation, and (c) 3 questions my professor might ask about my code, with short answers.

Before writing any code, ask me to paste the current contents of my file(s).

MY ROLE: Analyst
Branch: yourname-visit-faq
My files: visit.html, js/faq.js, and a new file css/visit.css

TASK A: Interactive feature #1, an FAQ accordion (visit.html, the section headed "Questions? We've got answers"; replace the dashed .todo box)
- 5–6 questions that open and close when clicked. Bonus: only one open at a time.
- Each question is a real <button> with aria-expanded and aria-controls, so it works with a keyboard and screen readers.
- A + icon that turns into – (or rotates) when open, and a smooth open/close (CSS is fine).
- After opening/closing, call ScrollTrigger.refresh() if it exists (the page height changed).
- Use ONLY these facts. If we don't know something, say "Call us at (858) 268-1168". Don't invent facts.
  • Hours: Mon–Thu 11 AM–9:30 PM · Fri–Sat 11 AM–10:30 PM · Sun 11 AM–10 PM
  • Online ordering for pickup through Clover: https://www.clover.com/online-ordering/daboba--kearny-mesa-san-diego
  • Loyalty reward points are earned by ordering with a Clover account
  • Caffeine-free option: Butterfly Pea Flower Pearl Coco Jelly Milk Tea (labeled caffeine-free on the menu)
  • Sizes: M and L for most drinks; yogurts and frappes come in M
  • They offer catering and office catering (from their Instagram); call the shop to arrange
  • They also serve banh mi (from their Instagram)

TASK B: Map (visit.html; replace the dashed .todo box that says "map")
- I'll get the embed code from Google Maps (search "Daboba Kearny Mesa" → Share → Embed a map → Copy HTML).
- Make it responsive: 100% wide, about 350px tall, rounded corners like the site, no border, a title attribute, loading="lazy".
- Add a "Get directions" button (.btn .btn-gold) linking to the Google Maps page for the shop.

TASK C: Website analysis (for our overview page and slides; I'll give this text to the Project Manager)
Help me write short, clear text for 3 problems with the current site. For each: What's wrong → Why it matters to customers → How our redesign fixes it. I'll take the screenshots myself.
  1. The whole menu is one big image (dabobakearnymesa.com/Menu): you can't search it, it's hard to read on a phone, search engines and screen readers can't read it. Our fix: a real text menu with search and filters.
  2. Outdated design: black background, default font, everything in one centered column, doesn't match the Daboba brand (compare daboba.us and dabobasantee.com). Our fix: an on-brand, modern, mobile-first design.
  3. Hard to plan a visit: no map, no FAQ, and ordering sends you to Clover with a confusing loyalty-points note. Our fix: a Visit page with a map, hours, and an FAQ.
```

## Designer: Homepage photos · polish · animations

```text
PROJECT CONTEXT
I'm a college student in MIS 481. My team of 5 is acting as a digital consulting firm. We're redesigning the website of a local boba shop: Daboba Kearny Mesa (4411 Mercury St, Suite 105B, San Diego, CA 92111 · (858) 268-1168 · Instagram @daboba_kearnymesasd · current site: https://www.dabobakearnymesa.com/). This is an academic concept site, NOT the official website.
Project rules: keep the academic disclaimer in the footer; any form is demo-only; never collect payment or personal data; use original, licensed, or AI-generated images (don't copy the shop's photos).

HOW I'M GRADED
Each student is graded on their own GitHub branch: meaningful, frequent commits with clear messages, a pull request, and whether I can explain my own code in a live presentation. So I must UNDERSTAND everything you write.

TECH SETUP (already built; don't change the stack)
- Plain HTML, CSS, and JavaScript only. No React, no npm, no build tools, no frameworks, no new libraries.
- Hosted on Netlify from our GitHub repo. It updates automatically when changes are merged into main.
- 5 pages: index.html (project overview), home.html (homepage), menu.html (full menu), specials.html (specials + quiz), visit.html (hours, map, FAQ).
- Shared files I must NOT edit (unless I'm the Designer): css/styles.css, js/main.js (phone menu + header), js/animations.js.
- Every page loads GSAP 3.13 + ScrollTrigger + Lenis (smooth scrolling) from a CDN, then js/main.js, js/animations.js, then that page's own script.
- Animations: any element with class="reveal" starts hidden (GSAP sets an inline opacity: 0) and fades up when scrolled into view. If my JavaScript shows/hides or adds elements, the shown elements may need gsap.set(el, { opacity: 1, y: 0 }) and then ScrollTrigger.refresh(). Always check that window.gsap / window.ScrollTrigger exist first.
- Design: cozy café look. CSS variables: --green #0e4a2f, --green-dark #08311f, --cream #f7f1e7, --paper #efe4d2, --card #fffaf2, --gold #e0a93b, --gold-soft #f6deac, --brown #7a4b2a, --muted #6b6357, --radius (22px), --shadow. Fonts: var(--serif) = Fraunces (headings), var(--sans) = DM Sans (body).
- Ready-made CSS classes: .container, .section, .section-alt (beige band), .section-head (centered heading block), .eyebrow (small gold label), .grid (responsive card grid), .split (2 columns, 1 on phones), .card, .tag / .tag-gold / .tag-leaf (pill labels), .prices (use <span><small>M</small>$4.95</span>), .btn with .btn-gold / .btn-green / .btn-outline, .chips + .chip (+ .active), .panel (green rounded box), .todo (dashed placeholder box: delete it when replaced), .reveal.
- Drink drawings: <svg class="cup" style="color:#b07a4f"><use href="#cup"/></svg>. Kinds: #cup (milk tea with pearls), #cup-foam (cheese foam), #cup-fruit (fruit tea), #cup-frappe (blended). The color sets the drink color. Give it a width/height when used outside the existing frames.

HOW TO HELP ME
1. Teach as you go: explain each part in plain English, like I'm a beginner.
2. Work in small steps. After each step: tell me how to test it (VS Code "Live Server" extension), then tell me to commit and push in GitHub Desktop and give me a short commit message (e.g. "Add FAQ questions"). I want at least 5 commits.
3. Only change MY files (listed below). If something needs a shared file changed, tell me to ask the Designer.
4. Put my CSS in my own CSS file and link it in my page's <head> right after css/styles.css.
5. Keep code short, simple, and well-commented. It must work on phones (375px wide) and with a keyboard.
6. When we're done, give me: (a) a row for our AI-USE.md log (Tool | What I asked for | What I tested or changed myself), (b) a 1-minute script explaining my feature and code for our presentation, and (c) 3 questions my professor might ask about my code, with short answers.

Before writing any code, ask me to paste the current contents of my file(s).

MY ROLE: Designer
Branch: yourname-homepage
My files: home.html, css/styles.css, js/animations.js, the images/ folder, and (optional) a new js/home.js
Important: I own the shared stylesheet, so after ANY change to css/styles.css I must check all 5 pages so I don't break my teammates' pages.

TASK A: Real photos on the homepage
- Replace the drawn cups with real photos in: the "Best sellers" cards, the "Kearny Mesa specials" cards, and the arch in the "Our shop" section. I'll take my own photos at the shop or make AI images (no copying the shop's Instagram/Yelp photos).
- Show me how to resize and compress photos (about 1200px wide max, under ~300 KB, e.g. with squoosh.app) and how to name them (e.g. images/cheese-black-tea.jpg).
- Show me how to swap <svg class="cup">…</svg> for an <img> with good alt text, plus CSS so photos fill the rounded/arched frames nicely (object-fit: cover).
- Keep the drawings for any drink I don't have a photo of.

TASK B: Polish the homepage
- Check spacing, wording, buttons, and that every link works (menu.html, specials.html, visit.html, Instagram).
- Make sure the hero looks great on a phone (375px) and a laptop (1280px).

TASK C (optional, only if time): an "Open now / Closed now" badge in the homepage hero
- Uses JavaScript + the shop hours: Mon–Thu 11 AM–9:30 PM · Fri–Sat 11 AM–10:30 PM · Sun 11 AM–10 PM.
- Put the code in a new js/home.js and add the script tag at the bottom of home.html.

TASK D: Accessibility + quality check of my files
- Color contrast, alt text, heading order (one h1), visible keyboard focus styles, and the "reduce motion" setting (animations.js already turns animations off for people who ask for less motion). Fix what you find.

TASK E: Help me explain the animations in js/animations.js for the presentation
- Lenis smooth scrolling, the GSAP intro timeline, floating pearls/leaves, the hero parallax, and scroll-reveal with ScrollTrigger.batch. Walk me through it line by line. Only change it if something looks wrong.
```

## Developer: Menu search + filter

```text
PROJECT CONTEXT
I'm a college student in MIS 481. My team of 5 is acting as a digital consulting firm. We're redesigning the website of a local boba shop: Daboba Kearny Mesa (4411 Mercury St, Suite 105B, San Diego, CA 92111 · (858) 268-1168 · Instagram @daboba_kearnymesasd · current site: https://www.dabobakearnymesa.com/). This is an academic concept site, NOT the official website.
Project rules: keep the academic disclaimer in the footer; any form is demo-only; never collect payment or personal data; use original, licensed, or AI-generated images (don't copy the shop's photos).

HOW I'M GRADED
Each student is graded on their own GitHub branch: meaningful, frequent commits with clear messages, a pull request, and whether I can explain my own code in a live presentation. So I must UNDERSTAND everything you write.

TECH SETUP (already built; don't change the stack)
- Plain HTML, CSS, and JavaScript only. No React, no npm, no build tools, no frameworks, no new libraries.
- Hosted on Netlify from our GitHub repo. It updates automatically when changes are merged into main.
- 5 pages: index.html (project overview), home.html (homepage), menu.html (full menu), specials.html (specials + quiz), visit.html (hours, map, FAQ).
- Shared files I must NOT edit (unless I'm the Designer): css/styles.css, js/main.js (phone menu + header), js/animations.js.
- Every page loads GSAP 3.13 + ScrollTrigger + Lenis (smooth scrolling) from a CDN, then js/main.js, js/animations.js, then that page's own script.
- Animations: any element with class="reveal" starts hidden (GSAP sets an inline opacity: 0) and fades up when scrolled into view. If my JavaScript shows/hides or adds elements, the shown elements may need gsap.set(el, { opacity: 1, y: 0 }) and then ScrollTrigger.refresh(). Always check that window.gsap / window.ScrollTrigger exist first.
- Design: cozy café look. CSS variables: --green #0e4a2f, --green-dark #08311f, --cream #f7f1e7, --paper #efe4d2, --card #fffaf2, --gold #e0a93b, --gold-soft #f6deac, --brown #7a4b2a, --muted #6b6357, --radius (22px), --shadow. Fonts: var(--serif) = Fraunces (headings), var(--sans) = DM Sans (body).
- Ready-made CSS classes: .container, .section, .section-alt (beige band), .section-head (centered heading block), .eyebrow (small gold label), .grid (responsive card grid), .split (2 columns, 1 on phones), .card, .tag / .tag-gold / .tag-leaf (pill labels), .prices (use <span><small>M</small>$4.95</span>), .btn with .btn-gold / .btn-green / .btn-outline, .chips + .chip (+ .active), .panel (green rounded box), .todo (dashed placeholder box: delete it when replaced), .reveal.
- Drink drawings: <svg class="cup" style="color:#b07a4f"><use href="#cup"/></svg>. Kinds: #cup (milk tea with pearls), #cup-foam (cheese foam), #cup-fruit (fruit tea), #cup-frappe (blended). The color sets the drink color. Give it a width/height when used outside the existing frames.

HOW TO HELP ME
1. Teach as you go: explain each part in plain English, like I'm a beginner.
2. Work in small steps. After each step: tell me how to test it (VS Code "Live Server" extension), then tell me to commit and push in GitHub Desktop and give me a short commit message (e.g. "Add FAQ questions"). I want at least 5 commits.
3. Only change MY files (listed below). If something needs a shared file changed, tell me to ask the Designer.
4. Put my CSS in my own CSS file and link it in my page's <head> right after css/styles.css.
5. Keep code short, simple, and well-commented. It must work on phones (375px wide) and with a keyboard.
6. When we're done, give me: (a) a row for our AI-USE.md log (Tool | What I asked for | What I tested or changed myself), (b) a 1-minute script explaining my feature and code for our presentation, and (c) 3 questions my professor might ask about my code, with short answers.

Before writing any code, ask me to paste the current contents of my file(s).

MY ROLE: Developer
Branch: yourname-menu-search
My files: js/menu.js, menu.html (only the search/filter area at the top of the menu), and a new file css/menu.css

MY TASK: the technology enhancement, a searchable, filterable menu on menu.html
Why it matters: the shop's current menu is one big image. Ours lists all 40 drinks as real text, and search + filters make it fast to find a drink on a phone.

How menu.html is already built:
- Filter buttons: <div class="chips"> containing <button class="chip" data-filter="all"> plus buttons with data-filter = brown-sugar, milk-tea, cheese-tea, fruit-tea, km-special, yogurt-frappe. "All" starts with class="chip active".
- Each category: <section class="menu-group" id="..." data-category="brown-sugar"> with a heading (.menu-group-head) and a .menu-list of drinks.
- Each drink: <article class="menu-item reveal" data-category="cheese-tea" data-name="cheese black tea"> … </article> (data-name is lowercase).
- Some drinks have tags like "Best seller", "Fan favorite", or "Caffeine-free" in a <span class="tag">.

Build, step by step:
1. A search box above the chips: <input type="search"> with a label (can be visually hidden) or aria-label, placeholder "Search drinks…", styled to match the site (rounded, white, gold focus ring). Optional clear (×) button.
2. Clicking a chip filters by category, moves the "active" class, and sets aria-pressed="true/false".
3. Search and category work TOGETHER (e.g. "matcha" + Brown Sugar = only brown sugar matcha drinks). Search is case-insensitive and also matches tag words (e.g. typing "caffeine" finds the caffeine-free drink).
4. Hide a whole .menu-group when none of its drinks match.
5. Show a friendly "No drinks found. Try another search." message when nothing matches (add this element to menu.html).
6. Show a live result count like "Showing 12 drinks".
7. After every filter: make shown items visible with gsap.set(el, { opacity: 1, y: 0 }) (only if window.gsap exists), then call ScrollTrigger.refresh().
8. Delete the dashed .todo box when done.
Use the hidden attribute (or a CSS class) to hide things, an "input" event for the search box, and "click" events for the chips. Put the filtering in ONE small, well-commented function that both events call.

Bonus (only if time): support a link like menu.html?cat=cheese-tea that opens the menu already filtered.
```

## Content Specialist: Drink Finder quiz · proofreading

```text
PROJECT CONTEXT
I'm a college student in MIS 481. My team of 5 is acting as a digital consulting firm. We're redesigning the website of a local boba shop: Daboba Kearny Mesa (4411 Mercury St, Suite 105B, San Diego, CA 92111 · (858) 268-1168 · Instagram @daboba_kearnymesasd · current site: https://www.dabobakearnymesa.com/). This is an academic concept site, NOT the official website.
Project rules: keep the academic disclaimer in the footer; any form is demo-only; never collect payment or personal data; use original, licensed, or AI-generated images (don't copy the shop's photos).

HOW I'M GRADED
Each student is graded on their own GitHub branch: meaningful, frequent commits with clear messages, a pull request, and whether I can explain my own code in a live presentation. So I must UNDERSTAND everything you write.

TECH SETUP (already built; don't change the stack)
- Plain HTML, CSS, and JavaScript only. No React, no npm, no build tools, no frameworks, no new libraries.
- Hosted on Netlify from our GitHub repo. It updates automatically when changes are merged into main.
- 5 pages: index.html (project overview), home.html (homepage), menu.html (full menu), specials.html (specials + quiz), visit.html (hours, map, FAQ).
- Shared files I must NOT edit (unless I'm the Designer): css/styles.css, js/main.js (phone menu + header), js/animations.js.
- Every page loads GSAP 3.13 + ScrollTrigger + Lenis (smooth scrolling) from a CDN, then js/main.js, js/animations.js, then that page's own script.
- Animations: any element with class="reveal" starts hidden (GSAP sets an inline opacity: 0) and fades up when scrolled into view. If my JavaScript shows/hides or adds elements, the shown elements may need gsap.set(el, { opacity: 1, y: 0 }) and then ScrollTrigger.refresh(). Always check that window.gsap / window.ScrollTrigger exist first.
- Design: cozy café look. CSS variables: --green #0e4a2f, --green-dark #08311f, --cream #f7f1e7, --paper #efe4d2, --card #fffaf2, --gold #e0a93b, --gold-soft #f6deac, --brown #7a4b2a, --muted #6b6357, --radius (22px), --shadow. Fonts: var(--serif) = Fraunces (headings), var(--sans) = DM Sans (body).
- Ready-made CSS classes: .container, .section, .section-alt (beige band), .section-head (centered heading block), .eyebrow (small gold label), .grid (responsive card grid), .split (2 columns, 1 on phones), .card, .tag / .tag-gold / .tag-leaf (pill labels), .prices (use <span><small>M</small>$4.95</span>), .btn with .btn-gold / .btn-green / .btn-outline, .chips + .chip (+ .active), .panel (green rounded box), .todo (dashed placeholder box: delete it when replaced), .reveal.
- Drink drawings: <svg class="cup" style="color:#b07a4f"><use href="#cup"/></svg>. Kinds: #cup (milk tea with pearls), #cup-foam (cheese foam), #cup-fruit (fruit tea), #cup-frappe (blended). The color sets the drink color. Give it a width/height when used outside the existing frames.

HOW TO HELP ME
1. Teach as you go: explain each part in plain English, like I'm a beginner.
2. Work in small steps. After each step: tell me how to test it (VS Code "Live Server" extension), then tell me to commit and push in GitHub Desktop and give me a short commit message (e.g. "Add FAQ questions"). I want at least 5 commits.
3. Only change MY files (listed below). If something needs a shared file changed, tell me to ask the Designer.
4. Put my CSS in my own CSS file and link it in my page's <head> right after css/styles.css.
5. Keep code short, simple, and well-commented. It must work on phones (375px wide) and with a keyboard.
6. When we're done, give me: (a) a row for our AI-USE.md log (Tool | What I asked for | What I tested or changed myself), (b) a 1-minute script explaining my feature and code for our presentation, and (c) 3 questions my professor might ask about my code, with short answers.

Before writing any code, ask me to paste the current contents of my file(s).

MY ROLE: Content Specialist
Branch: yourname-drink-finder
My files: specials.html, js/quiz.js, and a new file css/specials.css

TASK A: Interactive feature #2, a "Drink Finder" quiz
Where: specials.html, inside <section id="drink-finder">; replace the dashed .todo box inside the .card.
- 3 questions, shown one at a time, with big answer buttons:
  Q1: Creamy or refreshing?   Q2: Caffeine or no caffeine?   Q3: Sweet treat or something light?
- A progress indicator ("Question 2 of 3" or dots) and a Back button.
- At the end, a result card: drink name, price, a cup drawing in the drink's color, a one-line "why you'll like it", and two buttons: "See the full menu" (menu.html) and "Try again".
- Keep the answer → drink mapping in ONE JavaScript object so it's easy to explain.
- Works with a keyboard and looks good on phones; reuse the site's .btn, .btn-gold, .btn-green, .card, .prices styles.
- When content changes, call ScrollTrigger.refresh() if it exists.
Use these real drinks from the Kearny Mesa menu:
  creamy + caffeine + sweet → Roasted Brown Sugar Pearl Milk Tea · M $5.75 / L $6.75 · #cup, color #b07a4f
  creamy + caffeine + light → Cheese Black Tea · M $4.95 / L $5.95 · #cup-foam, color #8a4f2a
  creamy + no caffeine + sweet → Taro Crème Frappe · M $6.75 · #cup-frappe, color #b49ad6
  creamy + no caffeine + light → Butterfly Pea Flower Pearl Coco Jelly Milk Tea · M $5.50 / L $6.50 · labeled caffeine-free · #cup, color #6f7fd8
  refreshing + caffeine + sweet → Passion Fruit Green Tea · M $4.95 / L $5.95 · #cup-fruit, color #f2a03d
  refreshing + caffeine + light → Seasons Tea · M $4.25 / L $5.25 · #cup-fruit, color #d9a24a
  refreshing + no caffeine + sweet → Mango Frappe · M $6.75 · #cup-frappe, color #f2b04a
  refreshing + no caffeine + light → Strawberry Yogurt · M $6.75 · #cup-frappe, color #f2a0a8
Only the butterfly pea drink is labeled caffeine-free on the menu. For the other "no caffeine" picks, show a small note: "Ask our staff to confirm caffeine content."

TASK B: Content + proofreading
- Proofread all 5 pages (index, home, menu, specials, visit). Give me a list of typos or awkward wording, grouped by page, so I can send each fix to that page's owner. I only edit specials.html myself.
- On specials.html, rewrite the 4 seasonal drink descriptions (Fruit Matcha, Sesame Crème, Coco Mango Sago, Kyoto Matcha Series) in a friendly, cozy voice. Don't invent ingredients we can't confirm; I'll check the shop's Instagram highlights and tell you what I see.
```

