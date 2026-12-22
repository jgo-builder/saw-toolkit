# SAW Bot style library (part 1 of 2)

Use when building or restyling a SAW, or when the owner picks or changes a house style. Default house style: **13 Harbor Light** (formerly Navy). 27 styles, numbered 1-27 in alphabetical order. Styles 1-14 are in this file; styles 15-27 are in "SAW Bot style library 2".

## Index (A-Z)
1 Autumn Orchard · 2 Blueprint · 3 Bubblegum Pop · 4 Campfire · 5 Citrus Ribbon · 6 Confetti · 7 Deep Sea · 8 Desert Bloom · 9 Front Page · 10 Glacier · 11 Golden Hour · 12 Greenhouse · 13 Harbor Light (default) · 14 Harvest Moon · 15 High Beam · 16 Marigold Gazette · 17 Midnight Iris · 18 Mission Control · 19 Neon Orchid · 20 Nordic Fjord · 21 Origami · 22 Rose Atelier · 23 Rubber Stamp · 24 Solar Flare · 25 Sunday Paper · 26 Synthwave Sunset · 27 Velvet Dusk

## How to apply a style
1. Build the SAW with the recipe's app shell and its base styles. The base styles are the shared base below: Midnight Iris tokens (formerly Indigo Paper). Harbor Light, the default, is applied as an override like every other style.
2. Add one `<style id="saw-style">` block at the end of `<head>`, after the base styles. If the style is not marked "(no shared base)", put the shared base block first, then the style's CSS block exactly as written.
3. In that CSS, each font code (F1, F2 ...) stands for the font list in "Font codes" followed by `,SYS`. Replace the code with that full list. `SYS` = `system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif`.
4. Built-in logo mark only: in the inline SVG logo, set the tile fill to the first "logo" color and the three bars to the second, third and second colors. Never recolor the owner's own logo.
5. Chart series: in the chart code, set the site/series color map (`SC`) to the three "chart" colors in order, and set any hardcoded series color that was the third base color to the third chart color. If the chart code hardcodes the second series color, use the second chart color.
6. 3-digit hex is short: repeat each digit (fff = #ffffff).
7. If the owner gave brand colors, keep their primary and accent and take only the style's type, header treatment and shapes; say which you did. Keep text contrast at least 4.5:1.

## Shared base block
```css
body{font-family:var(--sans)}h1,h2,h3,header .app{font-family:var(--disp)}
```

## Fonts (offline)
Font files cannot ship inside the skill text. Each stack ends with system fallbacks, so a named font shows only if it is installed on the viewer's device; otherwise the system font shows and layout stays the same, but letter shapes can differ slightly from the drafts. Never load web fonts or a CDN. Embed a font file only if the owner supplies it and confirms a license.

## Font codes
F1 "Source Sans 3",Inter ; F2 "Libre Baskerville",Merriweather ; F3 "IBM Plex Sans",Inter ; F4 "IBM Plex Mono","Roboto Mono" ; F5 Nunito,"Nunito Sans" ; F6 Fredoka,"Baloo 2",Nunito ; F7 Manrope,Inter ; F8 Inter ; F9 Poppins,"Nunito Sans" ; F10 Bungee,Righteous,Poppins ; F11 Sora,Outfit ; F12 Karla,"Nunito Sans" ; F13 Fraunces,"Roboto Slab" ; F14 Geist,Inter ; F15 Outfit,Inter ; F16 Montserrat,"Nunito Sans" ; F17 "Playfair Display","Libre Baskerville" ; F18 "Plus Jakarta Sans",Inter ; F19 "Nunito Sans",Nunito ; F20 Shrikhand,"Alfa Slab One","Cooper Black" ; F21 "Atkinson Hyperlegible",Verdana,Tahoma ; F22 Anton,"Archivo Black","Arial Black" ; F23 "Zen Kaku Gothic New","Noto Sans JP",Inter ; F24 "Zen Old Mincho","Noto Serif JP",Georgia ; F25 "Nunito Sans",Inter ; F26 "Cormorant Garamond","EB Garamond",Georgia ; F27 Archivo,Inter ; F28 "Archivo Black",Archivo ; F29 "Space Grotesk",Inter ; F30 Fraunces,Newsreader,Georgia ; F31 Righteous,Orbitron,Outfit ; F32 "DM Sans",Inter ; F33 "DM Serif Display",Georgia

## Styles 1-14
**1 Autumn Orchard**
logo 4a2545 fffaf0 e8923a · chart 5a2a52 d2691e 7a8450
```css
:root{--bg:#f3ead9;--card:#fffaf0;--ctl:#fffdf7;--surf2:#eee2cc;--hover:#f5ecdb;--line:#dccdb2;--grid:#e6d9c0;--axis:#a08d70;--txt:#2e2118;--head:#4a2545;--mut:#6e5a48;--b:#5a2a52;--b2:#4a2545;--accent:#d2691e;--onb:#fffaf0;--nav1:#4a2545;--nav2:#351a32;--onnav:#fbeede;--navmark:#e8923a;--foottxt:#ecdcc8;--tipbg:#351a32;--tiptxt:#fffaf0;--mark:#f4d7a1;--sans:F1;--disp:F2}h1{font-size:30px;font-weight:700}h2{font-weight:700}header.brandbar{background:#f3ead9;border-bottom:3px double #5a2a52}.card,.kpi{border-color:#dccdb2}.kpi .v{font-family:var(--disp);color:#4a2545}
```

**2 Blueprint**
logo 0b2d54 fff ffd166 · chart fff ffd166 7fd1ff
```css
:root{--bg:#0f3a6b;--card:#123f73;--ctl:#174a84;--surf2:#174a84;--hover:#1a508c;--line:#7fa6d1;--grid:#2f5a8c;--axis:#a9c4e3;--txt:#eef5ff;--head:#fff;--mut:#bcd2ec;--b:#fff;--b2:#fff;--accent:#ffd166;--onb:#0f3a6b;--nav1:#0b2d54;--nav2:#0b2d54;--onnav:#fff;--navmark:#ffd166;--foottxt:#cfe0f5;--tipbg:#0b2d54;--tiptxt:#fff;--mark:#6b5a1a;--good:#8ef0b5;--warn:#ffd166;--bad:#ff9b8a;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F3;--disp:F4}h1{font-size:28px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}h2{font-weight:600}#sampleBanner button{color:#1a1a1a}body{background-color:#0f3a6b;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:100px 100px,100px 100px,20px 20px,20px 20px}header.brandbar{background:transparent;border-bottom:1px dashed #7fa6d1}nav#topnav{border-bottom:1px solid #7fa6d1;box-shadow:none}.card,.kpi{border:1px solid #cfe0f5;border-radius:0;box-shadow:none}.kpi .v{font-family:var(--disp);color:#fff}button,.btn,input,select,textarea{border-radius:0}.chip[aria-pressed="true"]{background:#fff;color:#0f3a6b}
```

**3 Bubblegum Pop**
logo d6267f fff ffe066 · chart d6267f 2bb3e0 ffb703
```css
:root{--bg:#fff4fa;--card:#fff;--ctl:#fff;--surf2:#ffe6f2;--hover:#fff0f8;--line:#f6cfe2;--grid:#f9dfeb;--axis:#c08aa6;--txt:#3a1d33;--head:#b5176b;--mut:#7d5570;--b:#d6267f;--b2:#b5176b;--accent:#ffb703;--onb:#fff;--nav1:#d6267f;--nav2:#a3125f;--onnav:#fff;--navmark:#ffe066;--foottxt:#ffe0ef;--tipbg:#a3125f;--tiptxt:#fff;--mark:#fff0a6;--sans:F5;--disp:F6}h1{font-size:34px;font-weight:600}h2{font-weight:600}header.brandbar{background:#fff4fa;border-bottom:0}nav#topnav{border-bottom:6px solid #ffe066}.card,.kpi{border-radius:20px;border-width:2px;box-shadow:0 4px 0 #f6cfe2}button,.btn,.chip,input,select{border-radius:999px}.kpi .v{font-family:var(--disp);font-size:34px}
```

**4 Campfire**
logo 2b221d ff6a2b ffc53d · chart ff6a2b ffc53d f25f5c
```css
:root{--bg:#17120f;--card:#221b17;--ctl:#2b221d;--surf2:#2b221d;--hover:#30261f;--line:#3d312a;--grid:#342a24;--axis:#8a786c;--txt:#f4ece6;--head:#fff7f0;--mut:#bda99c;--b:#ff6a2b;--b2:#ff9159;--accent:#ffc53d;--onb:#1d0f07;--nav1:#2a1a12;--nav2:#1d120d;--onnav:#fbeee4;--navmark:#ffc53d;--foottxt:#d9c4b6;--tipbg:#3a2b23;--tiptxt:#fff7f0;--mark:#6b4a10;--warn:#ffc53d;--good:#4ade80;--bad:#f87171;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F7;--disp:F7}h1{font-size:30px;font-weight:800;letter-spacing:-.02em}h2{font-weight:800}#sampleBanner button{color:#1a1a1a}header.brandbar{background:#17120f;border-bottom:1px solid #3d312a}nav#topnav{border-bottom:3px solid #ff6a2b}.kpi .v{color:#fff7f0}.card,.kpi{box-shadow:0 6px 20px rgba(0,0,0,.35)}
```

**5 Citrus Ribbon**
logo 635bff fff ffb020 · chart 635bff ff7a45 00b8d9
```css
:root{--bg:#f8f9fc;--card:#fff;--ctl:#fff;--surf2:#f1f3f9;--hover:#f5f6fb;--line:#e1e5ef;--grid:#e8ebf3;--axis:#8b93ad;--txt:#0a2540;--head:#0a2540;--mut:#4f5d78;--b:#635bff;--b2:#0a2540;--accent:#ff7a45;--onb:#fff;--nav1:#0a2540;--nav2:#0a2540;--onnav:#fff;--navmark:#ffb020;--foottxt:#c9d3e6;--tipbg:#0a2540;--tiptxt:#fff;--mark:#ffe08a;--sans:F8;--disp:F8}h1{font-size:32px;font-weight:700;letter-spacing:-.025em}h2{font-weight:700}header.brandbar{border-bottom:0;position:relative;background:#fff}header.brandbar::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:linear-gradient(90deg,#ffb020,#ff5f8f 35%,#a259ff 65%,#3b82f6)}.kpi .v{color:#0a2540}h1{background:linear-gradient(90deg,#0a2540,#635bff 60%,#ff5f8f);-webkit-background-clip:text;background-clip:text;color:transparent;display:inline-block}
```

**6 Confetti**
logo f23d5a fff ffd23f · chart 2456d6 f23d5a ffd23f
```css
:root{--bg:#fbf6e9;--card:#fff;--ctl:#fff;--surf2:#f3ecd8;--hover:#faf3df;--line:#1b1b1b;--grid:#e2dac4;--axis:#555;--txt:#1b1b1b;--head:#1b1b1b;--mut:#4a4a4a;--b:#2456d6;--b2:#1b1b1b;--accent:#f23d5a;--onb:#fff;--nav1:#2456d6;--nav2:#2456d6;--onnav:#fff;--navmark:#ffd23f;--foottxt:#fbf6e9;--tipbg:#1b1b1b;--tiptxt:#fff;--mark:#ffe680;--sans:F9;--disp:F10}h1{font-size:30px;font-weight:400}h2{font-weight:400}header.brandbar{background:#ffd23f;border-bottom:3px solid #1b1b1b}nav#topnav{border-bottom:3px solid #1b1b1b;box-shadow:none}.card,.kpi{border:3px solid #1b1b1b;border-radius:14px;box-shadow:6px 6px 0 #2456d6}.kpi:nth-child(2n){box-shadow:6px 6px 0 #f23d5a}.kpi:nth-child(3n){box-shadow:6px 6px 0 #ffd23f}button,.btn,.chip{border:2px solid #1b1b1b}
```

**7 Deep Sea**
logo 0c3440 2dd4bf ff7f6b · chart 2dd4bf ff7f6b 7aa8ff
```css
:root{--bg:#041c24;--card:#082a34;--ctl:#0c3440;--surf2:#0c3440;--hover:#0f3b48;--line:#174a58;--grid:#113d4a;--axis:#6a97a3;--txt:#e4f6f8;--head:#7ff0e0;--mut:#93b9c2;--b:#2dd4bf;--b2:#7ff0e0;--accent:#ff7f6b;--onb:#041c24;--nav1:#06303b;--nav2:#041c24;--onnav:#e4f6f8;--navmark:#ff7f6b;--foottxt:#a9d3da;--tipbg:#0f3b48;--tiptxt:#fff;--mark:#5a4a1a;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F8;--disp:F11}h1{font-size:30px;font-weight:600}h2{font-weight:600}#sampleBanner button{color:#1a1a1a}body{background-image:radial-gradient(1200px 500px at 50% -100px,rgba(45,212,191,.18),transparent 70%)}header.brandbar{background:transparent;border-bottom:1px solid #174a58}nav#topnav{border-bottom:1px solid #174a58;box-shadow:none}.kpi .v{color:#e4f6f8}
```

**8 Desert Bloom**
logo b8502a fffaf2 2a7f78 · chart b8502a 2a7f78 e0a030
```css
:root{--bg:#f6ead9;--card:#fffaf2;--ctl:#fffdf8;--surf2:#f1e2cd;--hover:#f7ecdc;--line:#e3cfb3;--grid:#ead9c0;--axis:#a98c6a;--txt:#3b2618;--head:#8a3b1e;--mut:#7a5d47;--b:#b8502a;--b2:#8a3b1e;--accent:#2a7f78;--onb:#fffaf2;--nav1:#b8502a;--nav2:#8f3d1f;--onnav:#fff6ea;--navmark:#f2c14e;--foottxt:#f6e2cc;--tipbg:#8f3d1f;--tiptxt:#fffaf2;--mark:#f6dfa0;--sans:F12;--disp:F13}h1{font-size:34px;font-weight:700}h2{font-weight:700}header.brandbar{background:#f6ead9;border-bottom:4px solid #2a7f78}.card,.kpi{border-color:#e3cfb3;box-shadow:0 2px 0 #e3cfb3}.kpi .v{color:#8a3b1e}
```

**9 Front Page**
logo 0a0a0a fff ff4a2a · chart 111 9a9a9a e03616
```css
:root{--bg:#f5f5f4;--card:#fff;--ctl:#fff;--surf2:#f0f0ef;--hover:#f6f6f5;--line:#dcdcdc;--grid:#e8e8e8;--axis:#8a8a8a;--txt:#111;--head:#000;--mut:#555;--b:#111;--b2:#000;--accent:#e03616;--onb:#fff;--nav1:#0a0a0a;--nav2:#0a0a0a;--onnav:#fff;--navmark:#ff4a2a;--foottxt:#d4d4d4;--tipbg:#0a0a0a;--tiptxt:#fff;--mark:#ffe08a;--sans:F14;--disp:F14}h1{font-size:30px;font-weight:700;letter-spacing:-.02em}h2{font-weight:700}header.brandbar{border-bottom:1px solid #111}.card,.kpi{box-shadow:none}.kpi{border-left-width:4px}
```

**10 Glacier**
logo 0b3a57 fff 67e8f9 · chart 0e7490 38bdf8 94a3b8
```css
:root{--bg:#e8f3f9;--card:#fff;--ctl:#fff;--surf2:#eef6fb;--hover:#f2f9fc;--line:#cfe3ee;--grid:#dcebf3;--axis:#7f9fb1;--txt:#0f2a3a;--head:#0b3a57;--mut:#4d6b7c;--b:#0e7490;--b2:#0b5870;--accent:#06b6d4;--onb:#fff;--nav1:#0b3a57;--nav2:#0e7490;--onnav:#fff;--navmark:#67e8f9;--foottxt:#d6ecf5;--tipbg:#0b3a57;--tiptxt:#fff;--mark:#c5f3fb;--sans:F8;--disp:F15}h1{font-size:32px;font-weight:500;letter-spacing:-.01em}h2{font-weight:500}header.brandbar{background:linear-gradient(180deg,#fff,#e8f3f9);border-bottom:1px solid #cfe3ee}.card,.kpi{box-shadow:0 6px 20px rgba(11,58,87,.08);border-color:#d6e8f1}.kpi .v{font-family:var(--disp);font-weight:600;color:#0b3a57}
```

**11 Golden Hour**
logo 16161a e8dcc0 c9a24d · chart c9a24d 8c8f99 e8dcc0
```css
:root{--bg:#0d0d0f;--card:#16161a;--ctl:#1c1c21;--surf2:#1e1e23;--hover:#222228;--line:#33302a;--grid:#26262b;--axis:#7d7566;--txt:#efe9dc;--head:#d4af61;--mut:#a89f8d;--b:#c9a24d;--b2:#e2c27a;--accent:#c9a24d;--onb:#0d0d0f;--nav1:#141417;--nav2:#0d0d0f;--onnav:#e9dcbd;--navmark:#c9a24d;--foottxt:#c9b98f;--tipbg:#26262b;--tiptxt:#efe9dc;--mark:#5a4a1e;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F16;--disp:F17}h1{font-size:34px;font-weight:600}h2{font-weight:600}#sampleBanner button{color:#1a1a1a}header.brandbar{background:#0d0d0f;border-bottom:1px solid #c9a24d}header .app{letter-spacing:.02em}nav#topnav{border-bottom:1px solid #c9a24d;box-shadow:none}nav#topnav a,nav#topnav .mbtn{letter-spacing:.08em;text-transform:uppercase;font-size:13px}.card,.kpi{border-color:#3a3426;border-radius:4px;box-shadow:none}button,.btn,input,select,textarea{border-radius:3px}.kpi .v{font-family:var(--disp);font-weight:600;font-size:36px}
```

**12 Greenhouse**
logo 0d3b2a fff f5cf4a · chart 0f6b4a e8b923 3aa6a0
```css
:root{--bg:#dcf3e8;--card:#fff;--ctl:#fff;--surf2:#eaf7f0;--hover:#f0faf5;--line:#c3e3d3;--grid:#dcefe5;--axis:#7fa795;--txt:#10261d;--head:#0d3b2a;--mut:#45685a;--b:#0f6b4a;--b2:#0b4d35;--accent:#f2c230;--onb:#fff;--nav1:#0d3b2a;--nav2:#0a2e21;--onnav:#fff;--navmark:#f5cf4a;--foottxt:#d3ebdf;--tipbg:#0d3b2a;--tiptxt:#fff;--mark:#fbe9a3;--sans:F18;--disp:F18}h1{font-size:30px;font-weight:800}h2{font-weight:800}body{background-color:#dcf3e8;background-image:linear-gradient(rgba(15,107,74,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(15,107,74,.07) 1px,transparent 1px);background-size:28px 28px}header.brandbar{background:#0d3b2a;border-bottom:0}header .app{color:#fff}header .app small,header .right{color:#bfe3d2}header.brandbar svg.logo rect:first-child{fill:#155a41}h1,h2,h3{letter-spacing:-.01em}.kpi .v{color:#0d3b2a}
```

**13 Harbor Light** (no shared base) (default, formerly Navy)
logo 1f3a5f fff 9fd6cf · chart 1f3a5f 1f7a70 b2672a
```css
:root{--bg:#f3f5f8;--card:#fff;--ctl:#fff;--surf2:#eef2f4;--hover:#f6f9fa;--line:#d6dde2;--grid:#e6eaec;--axis:#9aa7ad;--txt:#1a2226;--head:#13263f;--mut:#55656d;--b:#1f3a5f;--b2:#13263f;--accent:#1f7a70;--onb:#fff;--nav1:#1f3a5f;--nav2:#13263f;--onnav:#fff;--navmark:#1f7a70;--foottxt:#cfd8dc;--tipbg:#1d2327;--tiptxt:#fff;--mark:#ffe27a;--good:#2E7D5B;--warn:#a35f00;--bad:#b3261e;--good-t:#e6f4ec;--good-b:#9fd0b2;--warn-t:#fff4e0;--warn-b:#f0c27a;--bad-t:#fde8e6;--bad-b:#f0a8a2;--sh:0 1px 3px rgba(16,30,40,.08);}.pill.good{background:#e6f4ec;color:#1d5a3f;border-color:#9fd0b2}.pill.warn{background:#fff4e0;color:#7a4700;border-color:#f0c27a}.pill.bad{background:#fde8e6;color:#a52a1f;border-color:#f0a8a2}td{padding:8px 10px;border-bottom:1px solid #edf0f2;vertical-align:top}tr.tot td{font-weight:800;border-top:2px solid var(--line);background:#f8fafb}#hov .ex{border-left:3px solid var(--accent);padding:4px 10px;margin:8px 0;background:#fafbfc;font-size:13.5px}footer{background:#122026;color:#cfd8dc;padding:18px 22px;font-size:13.5px;display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:30px}dialog::backdrop{background:rgba(10,20,25,.45)}#snack button{min-height:44px;background:#fff;color:#1d2327}mark{background:#ffe27a}#roBanner{background:#e8eef6;border-bottom:1px solid #b9c8dc;padding:8px 22px;font-weight:700;color:#13263f}.chart text{font:12px var(--sans);fill:#4a585f}
```

**14 Harvest Moon**
logo 332820 e0a526 8a9a3b · chart e0a526 d9622b 8a9a3b
```css
:root{--bg:#1f1812;--card:#2a211a;--ctl:#332820;--surf2:#332820;--hover:#372c23;--line:#4a3b2e;--grid:#3d3026;--axis:#9a8468;--txt:#f6ead6;--head:#f3c14b;--mut:#c4ad90;--b:#e0a526;--b2:#f3c14b;--accent:#d9622b;--onb:#1f1812;--nav1:#d9622b;--nav2:#b8471a;--onnav:#fff4e0;--navmark:#f3c14b;--foottxt:#e8d3b0;--tipbg:#3d3026;--tiptxt:#f6ead6;--mark:#6b5312;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F19;--disp:F20}h1{font-size:34px;font-weight:400}h2{font-weight:400}#sampleBanner button{color:#1a1a1a}header.brandbar{background:#1f1812;border-bottom:4px solid #e0a526}nav#topnav{border-bottom:4px solid #8a9a3b}.kpi .v{color:#f3c14b}.card,.kpi{border-radius:18px}
```
