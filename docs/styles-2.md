# SAW Bot style library 2 (part 2 of 2)

Styles 15-27 of the SAW Bot style library, in alphabetical order. Read "SAW Bot style library" first: it has the index, how to apply a style, the shared base block and the font codes. Default house style: 13 Harbor Light (formerly Navy).

## Styles 15-27
**15 High Beam**
logo 000 fff fd0 · chart 003087 000 b34700
```css
:root{--bg:#fff;--card:#fff;--ctl:#fff;--surf2:#f0f0f0;--hover:#fff6bf;--line:#000;--grid:#767676;--axis:#000;--txt:#000;--head:#000;--mut:#333;--b:#003087;--b2:#000;--accent:#fd0;--onb:#fff;--nav1:#000;--nav2:#000;--onnav:#fff;--navmark:#fd0;--foottxt:#fff;--tipbg:#000;--tiptxt:#fff;--mark:#fd0;--good:#006400;--warn:#7a4100;--bad:#a30000;--sans:F21;--disp:F21}h1{font-size:32px;font-weight:700}h2{font-weight:700}header.brandbar{border-bottom:4px solid #000}nav#topnav{box-shadow:none;border-bottom:4px solid #fd0}nav#topnav a.cur,nav#topnav .mbtn.cur{background:#fd0;color:#000;box-shadow:none}a{text-decoration:underline;text-underline-offset:2px}:focus-visible{outline:4px solid #000!important;box-shadow:0 0 0 8px #fd0}.card,.kpi{border:2px solid #000;box-shadow:none}button,.btn,input,select,textarea{border:2px solid #000}.kpi .v{color:#000}
```

**16 Marigold Gazette**
logo 15151c fff ff5a1f · chart 15151c 6d6af0 ff5a1f
```css
:root{--bg:#e6e6fb;--card:#fff;--ctl:#fff;--surf2:#eeeefe;--hover:#f3f2ff;--line:#d3d3f0;--grid:#e4e4f6;--axis:#8d8cb8;--txt:#111114;--head:#0b0b0f;--mut:#4f4f6b;--b:#15151c;--b2:#0b0b0f;--accent:#ff5a1f;--onb:#fff;--nav1:#111116;--nav2:#111116;--onnav:#fff;--navmark:#ff5a1f;--foottxt:#d9d9ea;--tipbg:#111116;--tiptxt:#fff;--mark:#ffd9c7;--sans:F8;--disp:F22}h1{font-size:46px;font-weight:400;text-transform:uppercase;letter-spacing:.01em}h2{font-weight:400}header.brandbar{border-bottom:0;background:#e6e6fb}header .app{font-family:var(--disp);text-transform:uppercase;font-size:34px;letter-spacing:.01em;font-weight:400}nav#topnav{border-bottom:4px solid #ff5a1f}.kpi .v{font-family:var(--disp);font-weight:400;font-size:40px;color:#111114;letter-spacing:.01em}.kpi{border-left-width:6px}.card{border-color:#d3d3f0}
```

**17 Midnight Iris** (no shared base) (formerly Indigo Paper)
logo 4338ca fff a5b4fc · chart 4338ca 0284c7 db2777

**18 Mission Control**
logo 23272b e3e6e8 2fd18b · chart 2fd18b 8b95a1 e0a458
```css
:root{--bg:#141618;--card:#1c1f22;--ctl:#23272b;--surf2:#23272b;--hover:#262a2e;--line:#33383d;--grid:#2a2e32;--axis:#6b7278;--txt:#e3e6e8;--head:#f3f5f6;--mut:#9aa1a7;--b:#2fd18b;--b2:#5ee0a6;--accent:#2fd18b;--onb:#06231a;--nav1:#1c1f22;--nav2:#1c1f22;--onnav:#d7dcdf;--navmark:#2fd18b;--foottxt:#aab1b6;--tipbg:#2b3035;--tiptxt:#fff;--mark:#5a4b12;--bad:#f07167;--good:#4ade80;--warn:#fbbf24;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F3;--disp:F4}h1{font-size:26px;font-weight:600}h2{font-weight:600}#sampleBanner button{color:#1a1a1a}header.brandbar{background:#1c1f22;border-bottom:1px solid #33383d}nav#topnav{border-top:1px solid #33383d;border-bottom:1px solid #33383d;box-shadow:none}nav#topnav a,nav#topnav .mbtn{font-family:"IBM Plex Mono","Roboto Mono",monospace;text-transform:uppercase;letter-spacing:.06em;font-size:13px}.kpi .v,.kpi .l,label,th{font-family:"IBM Plex Mono","Roboto Mono",monospace}.kpi .l{text-transform:uppercase;letter-spacing:.05em;font-size:12.5px}.kpi .v{font-size:30px;color:#f3f5f6}.card,.kpi,button,.btn,input,select,textarea{border-radius:4px}h1,h2{text-transform:uppercase;letter-spacing:.04em}
```

**19 Neon Orchid**
logo 1d1d24 b98cff c6f542 · chart b98cff c6f542 f472b6
```css
:root{--bg:#0c0c0f;--card:#16161b;--ctl:#1d1d24;--surf2:#1f1f27;--hover:#20202a;--line:#2c2c36;--grid:#26262f;--axis:#6f6f80;--txt:#ececf1;--head:#fff;--mut:#a3a3b5;--b:#b98cff;--b2:#d3b8ff;--accent:#c6f542;--onb:#140a24;--nav1:#111116;--nav2:#0c0c0f;--onnav:#f1f1f6;--navmark:#c6f542;--foottxt:#b9b9c9;--tipbg:#26262f;--tiptxt:#fff;--mark:#5b4a12;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F8;--disp:F8}h1{font-size:30px;font-weight:600;letter-spacing:-.02em}h2{font-weight:600}#sampleBanner button{color:#1a1a1a}header.brandbar{background:#0c0c0f;border-bottom:1px solid #2c2c36}nav#topnav{border-bottom:1px solid #2c2c36;box-shadow:none}.card,.kpi{box-shadow:0 0 0 1px rgba(255,255,255,.02),0 8px 24px rgba(0,0,0,.35)}.kpi.sel{outline-color:#c6f542}.kpi .v{color:#fff}
```

**20 Nordic Fjord**
logo 3a4a57 fff d4a64a · chart 3d6b7a d4a64a a3b5bd
```css
:root{--bg:#eef0f1;--card:#fff;--ctl:#fff;--surf2:#e6e9eb;--hover:#f1f3f4;--line:#d3d8db;--grid:#e1e5e7;--axis:#8b979e;--txt:#1f2a30;--head:#2c3e50;--mut:#5b6a72;--b:#3d6b7a;--b2:#2c4f5b;--accent:#d4a64a;--onb:#fff;--nav1:#3a4a57;--nav2:#2c3a45;--onnav:#f3f6f7;--navmark:#d4a64a;--foottxt:#d6dee2;--tipbg:#2c3a45;--tiptxt:#fff;--mark:#f1e2b8;--sans:F7;--disp:F7}h1{font-size:30px;font-weight:700;letter-spacing:-.02em}h2{font-weight:700}header.brandbar{background:#eef0f1;border-bottom:1px solid #d3d8db}.card,.kpi{box-shadow:none;border-radius:8px}.kpi .v{color:#2c3e50}
```

**21 Origami**
logo 1f1d1a fbf9f4 c8372d · chart 1f1d1a c8372d 8a8478
```css
:root{--bg:#f5f1e8;--card:#fbf9f4;--ctl:#fff;--surf2:#eee9dd;--hover:#f3efe5;--line:#d9d2c3;--grid:#e4ddcf;--axis:#9a9284;--txt:#1f1d1a;--head:#1f1d1a;--mut:#5f5a50;--b:#c8372d;--b2:#1f1d1a;--accent:#c8372d;--onb:#fff;--nav1:#fbf9f4;--nav2:#fbf9f4;--onnav:#1f1d1a;--navmark:#c8372d;--foottxt:#d9d2c3;--tipbg:#1f1d1a;--tiptxt:#fbf9f4;--mark:#f7d9d4;--sans:F23;--disp:F24}h1{font-size:32px;font-weight:600}h2{font-weight:600}header.brandbar{background:#f5f1e8;border-bottom:1px solid #1f1d1a}nav#topnav{border-bottom:1px solid #d9d2c3;box-shadow:none}nav#topnav a:hover,nav#topnav .mbtn:hover{background:rgba(0,0,0,.05)}.card,.kpi{border-radius:2px;box-shadow:none}button,.btn,input,select,textarea{border-radius:2px}.kpi .v{font-family:var(--disp)}footer{border-top:3px solid #c8372d}
```

**22 Rose Atelier**
logo 8e4a55 fffaf8 e6bfa3 · chart a4545f c08a6a 8d7b8f
```css
:root{--bg:#faf1ee;--card:#fffaf8;--ctl:#fff;--surf2:#f5e6e1;--hover:#f9eeea;--line:#e8d3cc;--grid:#efdfda;--axis:#b39690;--txt:#3a2528;--head:#6e3b45;--mut:#85666a;--b:#a4545f;--b2:#7d3d48;--accent:#c08a6a;--onb:#fff;--nav1:#8e4a55;--nav2:#6e3b45;--onnav:#fff5f2;--navmark:#e6bfa3;--foottxt:#f3ddd6;--tipbg:#6e3b45;--tiptxt:#fffaf8;--mark:#f5dcc8;--sans:F25;--disp:F26}h1{font-size:38px;font-weight:600}h2{font-weight:600}header.brandbar{background:#faf1ee;border-bottom:1px solid #c08a6a}header .app{letter-spacing:.01em}.card,.kpi{border-radius:6px;box-shadow:none;border-color:#e8d3cc}.kpi .v{font-family:var(--disp);font-size:38px;color:#6e3b45}
```

**23 Rubber Stamp**
logo 111 fff e63312 · chart 111 e63312 f2b705
```css
:root{--bg:#e9e6df;--card:#fbfaf6;--ctl:#fff;--surf2:#ece8df;--hover:#f1eee6;--line:#111;--grid:#d6d1c6;--axis:#555;--txt:#111;--head:#111;--mut:#444;--b:#111;--b2:#111;--accent:#e63312;--onb:#fff;--nav1:#111;--nav2:#111;--onnav:#fff;--navmark:#e63312;--foottxt:#e9e6df;--tipbg:#111;--tiptxt:#fff;--mark:#ffd84d;--good:#1b7a3a;--warn:#9a5b00;--sans:F27;--disp:F28}h1{font-size:32px;font-weight:400;text-transform:uppercase}h2{font-weight:400}header.brandbar{background:#e9e6df;border-bottom:3px solid #111}nav#topnav{box-shadow:none;border-bottom:3px solid #111}.card,.kpi{border:2px solid #111;border-radius:0;box-shadow:5px 5px 0 #111}.kpi{border-left-width:8px}button,.btn,input,select,textarea,.chip,.tw{border-radius:0!important;border-color:#111}.chip[aria-pressed="true"]{background:#111;color:#fff}.kpi .v{font-family:var(--disp);font-weight:400}
```

**24 Solar Flare**
logo 17140d ffd23f ff4d1a · chart 17140d ffb800 ff4d1a
```css
:root{--bg:#fffaf0;--card:#fff;--ctl:#fff;--surf2:#fff1cc;--hover:#fff7e0;--line:#eadfc6;--grid:#f0e6cf;--axis:#8a7d62;--txt:#17140d;--head:#17140d;--mut:#5c5342;--b:#17140d;--b2:#17140d;--accent:#ff4d1a;--onb:#ffd23f;--nav1:#17140d;--nav2:#17140d;--onnav:#ffd23f;--navmark:#ff4d1a;--foottxt:#ffe9a3;--tipbg:#17140d;--tiptxt:#ffd23f;--mark:#ffe066;--sans:F29;--disp:F29}h1{font-size:34px;font-weight:700;letter-spacing:-.03em}h2{font-weight:700}header.brandbar{background:#ffd23f;border-bottom:3px solid #17140d}header .app{color:#17140d}header .app small,header .right{color:#3d3622}.kpi .v{font-family:var(--disp);color:#17140d}button.pri,.btn.pri{background:#ffd23f;color:#17140d;border-color:#17140d}.chip[aria-pressed="true"]{background:#17140d;color:#ffd23f;border-color:#17140d}.card{border-top:4px solid #ffd23f}
```

**25 Sunday Paper**
logo 23493a fbf8f1 d9a441 · chart 23493a c2703a 8a9a5b
```css
:root{--bg:#f4efe4;--card:#fbf8f1;--ctl:#fffdf8;--surf2:#eee7d8;--hover:#f3eee2;--line:#ddd3c0;--grid:#e6decd;--axis:#a2967f;--txt:#23201a;--head:#1f3a2e;--mut:#6b6355;--b:#23493a;--b2:#1b3a2d;--accent:#c2703a;--onb:#fbf8f1;--nav1:#23493a;--nav2:#1b3a2d;--onnav:#f7f1e4;--navmark:#d9a441;--foottxt:#e6dcc8;--tipbg:#1b3a2d;--tiptxt:#fbf8f1;--mark:#f1dfa2;--sans:F1;--disp:F30}h1{font-size:34px;font-weight:600}h2{font-weight:600}header.brandbar{background:#f4efe4;border-bottom:1px solid #23493a}header .app{font-size:28px}.card{border-color:#ddd3c0;box-shadow:none}.kpi{box-shadow:none}h1,h2{font-style:normal}
```

**26 Synthwave Sunset**
logo 2a1c55 ff4fc3 22e0ff · chart ff4fc3 22e0ff ffd166
```css
:root{--bg:#170f2e;--card:#221646;--ctl:#2a1c55;--surf2:#2a1c55;--hover:#2f2060;--line:#3d2c75;--grid:#332562;--axis:#8d7cc0;--txt:#f3ecff;--head:#ff7ad9;--mut:#b8a9e0;--b:#ff4fc3;--b2:#ff7ad9;--accent:#22e0ff;--onb:#170f2e;--nav1:#2b1760;--nav2:#1a0f3d;--onnav:#fff;--navmark:#22e0ff;--foottxt:#c9b8f0;--tipbg:#3d2c75;--tiptxt:#fff;--mark:#5a3d8a;--good:#4ade80;--warn:#fbbf24;--bad:#f87171;--good-t:#0f2a1d;--good-b:#2f6b4a;--warn-t:#2e2410;--warn-b:#7a5a1a;--bad-t:#331414;--bad-b:#7f2d2d;--color-scheme:dark;--sans:F15;--disp:F31}h1{font-size:32px;font-weight:400}h2{font-weight:400}#sampleBanner button{color:#1a1a1a}header.brandbar{background:#170f2e;border-bottom:2px solid #ff4fc3}nav#topnav{background:linear-gradient(90deg,#3a1d7a,#1a0f3d 60%,#0f2a55);border-bottom:2px solid #22e0ff}.kpi .v{color:#fff;text-shadow:0 0 12px rgba(255,79,195,.55)}h1{text-shadow:0 0 14px rgba(255,122,217,.45)}
```

**27 Velvet Dusk**
logo a4175c fff ffb547 · chart a4175c f0642a 7c4dbe
```css
:root{--bg:#fbf3f6;--card:#fff;--ctl:#fff;--surf2:#f8eaf0;--hover:#fbf1f5;--line:#ecd3de;--grid:#f1dee6;--axis:#b08a9b;--txt:#2a1220;--head:#5a1138;--mut:#7a5468;--b:#a4175c;--b2:#7d1047;--accent:#f0642a;--onb:#fff;--nav1:#b5185f;--nav2:#5e1140;--onnav:#fff;--navmark:#ffb547;--foottxt:#f6d9e6;--tipbg:#5e1140;--tiptxt:#fff;--mark:#ffd7a8;--sans:F32;--disp:F33}h1{font-size:34px;font-weight:400}h2{font-weight:400}header.brandbar{background:linear-gradient(100deg,#b5185f,#5e1140);border-bottom:0}header .app{color:#fff}header .app small,header .right{color:#f6d3e2}header.brandbar svg.logo rect:first-child{fill:#ffffff22;stroke:#ffffff55}nav#topnav{background:linear-gradient(90deg,#7d1047,#4a0d33)}.kpi .v{font-family:var(--disp);font-weight:400;font-size:38px;color:#7d1047}
```
