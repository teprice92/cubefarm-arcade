// ---------------------------------------------------------------------------
// Everything you normally edit is here. A new release is a one-line change.
//   version  text on the version chip
//   status   'Playable' | 'Live' | 'In development' | 'Hardware'
//   link     public URL, or null
//   note     shown instead of the launch button when link is null
//            (use 'Link pending' if a page is down)
//   color    the cabinet's neon colour
//   art      which drawing from ART below goes on the screen
// ---------------------------------------------------------------------------
const SITE_VERSION = 'v0.1.6';

const GAMES = [
  { name: 'STORMWAKE GP',    version: 'v0.25.0', status: 'Playable',       color: '#22d8e8', art: 'boat',   link: 'https://teprice92.github.io/stormwake-gp/', blurb: 'Hydro Thunder-style boat racing: themed courses, secret paths, and a generated 3D fleet.' },
  { name: 'Fare Frenzy',     version: 'v0.14.0', status: 'Playable',       color: '#ffc917', art: 'taxi',   link: 'https://teprice92.github.io/fare-frenzy/',  blurb: 'A Crazy Taxi successor with voiced drivers: grab a fare, drift the corners, beat the clock.' },
  { name: 'Robo Arena',      version: 'v0.3.0',  status: 'Playable',       color: '#ff8126', art: 'robots', link: 'https://teprice92.github.io/robo-arena/',   blurb: 'A Custom Robo-inspired arena battler with linked 2-player fights.' },
  { name: 'D&D Map Builder', version: 'v0.2.0',  status: 'In development', color: '#ff5a52', art: 'map',    link: null, note: 'No public link yet', blurb: 'A battle map editor with AI help when you bring your own key.' },
  { name: 'Pour Decisions',  version: 'v18',     status: 'Playable',       color: '#ff5cad', art: 'drinks', link: 'https://pour-decisions-sepia.vercel.app/',  blurb: 'A party drinking game for people who should know better.' },
  { name: 'ReelRadar',       version: 'Latest',  status: 'Live',           color: '#4be37a', art: 'reels',  link: 'https://reelradarslots.com',                blurb: 'Find your favorite slot machines.' },
  { name: 'Pixel Portal',    version: 'Working', status: 'Hardware',       color: '#ab7dff', art: 'portal', link: null, note: 'Lives on the shelf', blurb: "The retro console selector for Marshall's KALLAX." },
  { name: 'Raising Parents', version: 'Latest',  status: 'Live',           color: '#6fa8ff', art: 'house',  link: null, note: 'No public link',     blurb: 'The family app, built on Firebase.' },
];

// ---------------------------------------------------------------------------
// Screen art. Each is a 320 x 200 scene. Classes m-* move while the cabinet
// is hovered or focused (see style.css).
// ---------------------------------------------------------------------------
const range = n => Array.from({ length: n }, (_, i) => i);

const robot = (x, main, dark, flip) => `<g transform="translate(${x} 0)${flip ? ' scale(-1 1)' : ''}"><g class="m-bob">
  <path fill="${dark}" d="M-22 126h16v34h-22v-10zM6 126h16l6 24v10H6z"/><path fill="${main}" d="M-26 154h24v12h-28zM4 154h24l4 12H4z"/>
  <path fill="${main}" d="M-28 78h56l-6 50h-44z"/><path fill="${dark}" d="M-14 88h28v14h-28z"/>
  <path fill="${main}" d="M-44 76h20v26h-20zM24 76h20v20H24z"/><path fill="${dark}" d="M28 94h52v14H28zM-40 102h12v24h-12z"/><path fill="#fff" d="M80 97h6v8h-6z"/>
  <path fill="${main}" d="M-17 48h34l4 26h-42z"/><path fill="#1a1230" d="M-10 57h30v9h-30z"/><path fill="#fff" d="M4 59h12v5H4z"/><path fill="${dark}" d="M-14 32h7v18h-9z"/>
</g></g>`;

const ART = {
  boat: () => `<defs><linearGradient id="bs" x2="0" y2="1"><stop stop-color="#ff6a3c"/><stop offset="1" stop-color="#ffd08a"/></linearGradient><linearGradient id="bw" x2="0" y2="1"><stop stop-color="#12a3b4"/><stop offset="1" stop-color="#063a52"/></linearGradient></defs>
    <path fill="url(#bs)" d="M0 0h320v112H0z"/><circle cx="226" cy="84" r="34" fill="#fff0c4"/>
    <path fill="#b9443c" d="M0 108V76l30-22 26 20 34-34 44 48 30-12 40 32zM250 108l34-30 36 14v16z"/>
    <path fill="url(#bw)" d="M0 104h320v96H0z"/><path fill="#ffd08a" opacity=".7" d="M198 110h58v3h-58zM206 118h42v3h-42z"/>
    <path class="m-slide" fill="none" stroke="#5fe6ee" stroke-width="3" stroke-linecap="round" d="M-30 134h40M40 126h30M250 130h44M340 138h30M288 160h50M12 176h34"/>
    <g class="m-bob"><path fill="#eaffff" d="M10 172c18-40 44-48 78-38l24 34c-34 18-66 20-102 4z"/><path fill="#9beef2" d="M34 170c14-20 34-26 60-20l16 20c-26 10-50 10-76 0z"/>
      <path fill="#e8f4f8" d="m84 126 168-8c20 0 34-2 48-8-14 32-48 54-88 58H112z"/><path fill="#ff5a24" d="m94 146 194-20c-18 24-46 38-76 42H112z"/><path fill="#a62e10" d="m106 160 150-6c-14 8-28 12-44 14H112z"/>
      <path fill="#0c2436" d="m146 122 24-24h34l28 20z"/><path fill="#7ff0f7" d="M184 102h19l20 15-32 2z"/>
      <path fill="#ff5a24" d="M78 88h52l-8 14H90l8 26H86z"/><path fill="#fff" d="M94 92h28l-4 6H98z"/>
      <path class="m-blink" fill="#ffe27a" d="m84 132-46 6 46 10z"/></g>
    <path fill="#eaffff" d="M206 170c34 4 62-6 92-34-2 30-34 52-84 48z"/><path fill="#063a52" d="M0 184c60-14 110 10 170 0s100-8 150 2v14H0z"/>`,

  taxi: () => `<defs><linearGradient id="ts" x2="0" y2="1"><stop stop-color="#2d8df0"/><stop offset="1" stop-color="#bfe8ff"/></linearGradient></defs>
    <path fill="url(#ts)" d="M0 0h320v110H0z"/><path fill="#8dbfe0" d="M126 104V60h18V46h16v58zM166 104V56h22v14h12v34z"/>
    <path fill="#d9633a" d="M0 0h70v24l34 20v72L0 146z"/><path fill="#a8431f" d="m70 24 34 20v72l-34 9z"/><path fill="#6b57b8" d="M320 0h-62v30l-36 18v68l98 30z"/><path fill="#4d3b94" d="m258 30-36 18v68l36 11z"/>
    <path fill="#ffe08a" d="M10 22h18v22H10zM40 28h16v20H40zM10 62h18v22H10zM40 64h16v20H40zM274 40h14v20h-14zM298 34h14v22h-14zM274 76h14v18h-14z"/>
    <path fill="#e9d9b8" d="m104 110-104 50v40h320v-40l-98-50z"/><path fill="#3a3d4d" d="M134 106h58l118 94H6z"/>
    <path class="m-road" fill="none" stroke="#ffc917" stroke-width="7" stroke-dasharray="16 14" d="M163 108v100"/>
    <path fill="#1c1d28" opacity=".6" d="M72 180h180l12 12H60z"/>
    <g class="m-bob"><path fill="#14141c" d="M84 158h32v30H84zM206 158h32v30h-32z"/><path fill="#ffc917" d="M78 126c0-8 6-12 14-14l14-34c2-5 6-7 12-7h86c6 0 10 2 12 7l14 34c8 2 14 6 14 14v44H78z"/>
      <path fill="#e09a00" d="M78 152h166v18H78z"/><path fill="#1d2a44" d="m108 108 12-28h82l12 28z"/><path fill="#5b83b8" d="m118 106 11-24h20l-12 24z"/>
      <path fill="#14141c" d="M78 138h166v9H78z"/><path fill="#fff" d="${range(12).map(i => `M${80 + i * 14} ${i % 2 ? 142.500 : 138}h7v4.500h-7z`).join('')}"/>
      <path class="m-blink" fill="#ff3131" d="M84 118h26v14H84zM212 118h26v14h-26z"/><path fill="#fff" d="M140 152h42v13h-42z"/><path fill="#14141c" d="M130 52h62v19h-62z"/><path fill="#fff3b8" d="M134 56h54v12h-54z"/>
      <text x="161" y="66.500" text-anchor="middle" font-size="11" font-family="Bungee,sans-serif" fill="#14141c">FARE</text></g>`,

  robots: () => `<path fill="#2c1c38" d="M0 0h320v140H0z"/>${range(8).map(i => { const x = i % 4 * 82 - 4, y = i > 3 ? 72 : 2; return `<path fill="${['#7a3f6b', '#c2553f', '#3d6d8e', '#8a5a2c', '#446b58', '#5a4a9c', '#a8543a', '#3c5f88'][i]}" d="M${x} ${y}h74v62h-74z"/><path fill="#0006" d="M${x} ${y}h74v14h-74z"/>`; }).join('')}
    <path fill="#f4ead9" d="${range(5).map(i => `M${i * 82 - 12} 0h8v140h-8z`).join('')}M0 64h320v8H0zM0 134h320v8H0z"/>
    <path fill="#1c1626" d="M14 48h50v16H14zM184 114h38v20h-38z"/><path fill="#ffd23f" d="M266 36h22v14l-6 6v8h-10v-8l-6-6z"/><path fill="#46c46b" d="M106 100l8 16 8-22 6 22 10-14-6 32h-20z"/>
    <path fill="#c98a55" d="M0 142h320v58H0z"/><path stroke="#a66a3b" stroke-width="2" d="M0 158h320M0 178h320M60 142v16M200 158v20M110 178v22M270 178v22"/>
    <ellipse cx="82" cy="168" rx="56" ry="13" fill="none" stroke="#ff8126" stroke-width="4"/><ellipse cx="240" cy="168" rx="56" ry="13" fill="none" stroke="#a45cff" stroke-width="4"/>
    ${robot(82, '#ff8126', '#7c3408')}${robot(240, '#a45cff', '#ece5ff', true)}
    <path class="m-blink" fill="#fff6c9" d="m161 72 7 20 20-8-12 18 18 12-22 2 2 22-14-16-14 16 3-22-22-3 18-11-12-18 20 8z"/>`,

  map: () => { const F = '#cdb98f', S = '#77808f'; const tile = (x, y, w, h, c) => range(w * h).map(i => `<path fill="${c}" ${(i + (i / w | 0)) % 2 ? 'opacity=".86"' : ''} d="M${(x + i % w) * 20} ${(y + (i / w | 0)) * 20}h19v19h-19z"/>`).join('');
    return `<path fill="#2f6b3c" d="M0 0h320v200H0z"/>${[[8, 60], [12, 150], [300, 180], [206, 12], [150, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#1d4a2a"/><circle cx="${x - 3}" cy="${y - 3}" r="8" fill="#4c9a55"/>`).join('')}
    <path fill="#2f8fc4" d="M250 0h70v74c-30 6-34-14-46-30s-30-20-24-44z"/><path fill="none" stroke="#9fdcf5" stroke-width="3" d="M276 20h18M290 42h20"/>
    <path fill="#22242e" d="M32 12h136v56h64v48h56v72H92v-48H32z"/>${tile(2, 1, 6, 5, F)}${tile(8, 4, 3, 2, S)}${tile(5, 6, 9, 3, S)}
    <path fill="#8e1f12" d="M178 118h62v44h-62z"/><path class="m-blink" fill="#ff7a1f" d="M184 124h20v12h14v-8h16v16h-12v12h-28v-14h-10z"/>
    <path fill="#7b4a22" d="M138 82h22v16h-22zM100 112h20v8h-20z"/><path fill="#ffd23f" d="M147 87h5v6h-5z"/>
    <circle cx="70" cy="50" r="11" fill="#14141c"/><circle cx="70" cy="50" r="9" fill="#4aa3ff"/><circle cx="130" cy="150" r="11" fill="#14141c"/><circle cx="130" cy="150" r="9" fill="#58c94f"/>
    <g class="m-bob"><path fill="#5c0f16" d="m252 84 34 14v38l-34 22-34-22V98z"/><path fill="#ff5a52" d="m252 88 30 13-30 7-30-7z"/><path fill="#d92f35" d="m252 108-22 32-10-38zM252 108l22 32 10-38z"/><path fill="#ff8a7a" d="m252 108-21 33h42z"/><path fill="#a81c28" d="m231 143 21 12 21-12z"/>
    <text x="252" y="137" text-anchor="middle" font-size="16" font-family="Bungee,sans-serif" fill="#fff">20</text></g>`; },

  drinks: () => `<path fill="#3a0f4a" d="M0 0h320v200H0z"/><path fill="#5a1763" d="M160 100 60 0h60zM160 100 150 0h50zM160 100 240 0h60zM160 100 320 40v50zM160 100 0 50v50z"/>
    <path fill="#1d0a2c" d="M0 168h320v32H0z"/><path fill="#ff5cad" d="M0 164h320v5H0z"/>
    <g class="m-tilt-l"><path fill="#ffb01f" d="m72 74 66-10 12 92-66 10z"/><path fill="#ffd45a" d="m76 78 12-2 11 84-12 2z"/><path fill="#fff7e4" d="M66 66c0-12 14-16 22-10 6-10 22-10 28-2 12-4 24 2 24 14l-2 10-68 8z"/><path fill="none" stroke="#fff0d0" stroke-width="9" stroke-linejoin="round" d="m73 92-24 4 8 48 23-4"/></g>
    <g class="m-tilt-r"><path fill="#ff5cad" d="m186 82 74 12-44 42z"/><path fill="#ff9ccd" d="m186 82 74 12-10 10-58-10z"/><path fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" d="m176 66 98 16-60 56zM214 138l-8 48M182 184l48 8"/><circle cx="234" cy="84" r="9" fill="#9be15d"/><path stroke="#fff" stroke-width="3" d="m212 104 46-46"/></g>
    <path class="m-blink" fill="#fff3b0" d="m160 22 5 22 18-13-10 20 22 4-22 6 8 18-17-12-8 20-4-21-20 8 14-17-19-10 22-2z"/>
    <g fill="#2de2e6"><path d="M28 40h8v8h-8zM292 120h8v8h-8zM110 20h7v7h-7z"/><path fill="#ffd23f" d="M44 128h7v7h-7zM286 34h9v9h-9zM204 28h7v7h-7z"/></g>`,

  reels: () => { const seven = '<path fill="#ff3d5a" d="M-16-20h34v10L4 20h-15l12-28h-17z"/>', cherry = '<path fill="none" stroke="#1f8a43" stroke-width="4" d="M-9 8Q-4-14 10-20Q10 0 10 10"/><circle cx="-10" cy="11" r="10" fill="#e3203f"/><circle cx="10" cy="13" r="10" fill="#e3203f"/>', bell = '<path fill="#f2a900" d="M-18 12q6-6 6-18a12 14 0 0 1 24 0q0 12 6 18z"/><circle cy="16" r="5" fill="#a86f00"/>';
    return `<path fill="#06281b" d="M0 0h320v200H0z"/><g fill="none" stroke="#1c7a48" stroke-width="2"><circle cx="160" cy="100" r="50"/><circle cx="160" cy="100" r="92"/><circle cx="160" cy="100" r="134"/><circle cx="160" cy="100" r="176"/><path d="M0 100h320M160 0v200"/></g>
    <path class="m-spin" fill="#4be37a" opacity=".45" d="M160 100 L330 20 A188 188 0 0 1 346 122Z"/>
    <g fill="#d5ffe0"><circle class="m-blink" cx="34" cy="48" r="6"/><circle cx="290" cy="158" r="6"/><circle class="m-blink" cx="276" cy="34" r="5"/><circle cx="26" cy="164" r="4"/></g>
    <path fill="#8a6200" d="M52 48h216v112H52z"/><path fill="#ffd23f" d="M52 42h216v110H52z"/><path fill="#14100a" d="M62 52h196v90H62z"/>
    ${[seven, seven, cherry].map((s, i) => `<g transform="translate(${97 + i * 63} 97)"><path fill="#fffdf4" d="M-28-41h56v82h-56z"/><path fill="#cfc8b4" d="M-28-41h56v10h-56zM-28 31h56v10h-56z"/><svg x="-28" y="-41" width="56" height="82" viewBox="-28 -41 56 82"><g class="m-reel">${s}<g transform="translate(0 -62)">${i % 2 ? cherry : bell}</g><g transform="translate(0 62)">${i % 2 ? bell : cherry}</g></g></svg></g>`).join('')}
    <path fill="#ff3d5a" d="m56 90 12 7-12 7zM264 90l-12 7 12 7z"/><path stroke="#d8d2c0" stroke-width="7" d="M276 118V66"/><circle cx="276" cy="60" r="11" fill="#ff3d5a"/><path fill="#8a6200" d="M268 108h16v22h-16z"/>`; },

  portal: () => `<path fill="#221540" d="M0 0h320v200H0z"/><path fill="#f3ecff" d="M36 8h248v176H36z"/>${range(6).map(i => `<path fill="${['#3b2370', '#1f3f6e', '#4b1f5e', '#5a2a4a', '#12081f', '#24525c'][i]}" d="M${46 + i % 3 * 78} ${18 + (i / 3 | 0) * 82}h72v74h-72z"/>`).join('')}
    <path fill="#8d8a99" d="M54 70h56v16H54z"/><path fill="#5f5c6b" d="M54 80h56v6H54z"/><path fill="#d1304a" d="M60 74h10v4H60z"/><path fill="#c9c6d6" d="M66 48h32v22H66z"/>
    <path fill="#17171f" d="M132 72h56v16h-56z"/><path fill="#ff3d5a" d="M138 78h18v3h-18z"/><circle cx="176" cy="66" r="6" fill="#3a3a48"/>
    <path fill="#6a4bd8" d="M216 54h44v34h-44z"/><path fill="#4a31a5" d="M216 74h44v14h-44z"/><circle cx="238" cy="64" r="6" fill="#d9ceff"/>
    <path fill="#c9c2b0" d="M58 124h48v50H58z"/><path fill="#7ea05a" d="M65 130h34v22H65z"/><path fill="#a02860" d="M88 158h6v6h-6zM96 156h6v6h-6zM66 158h12v4H66z"/>
    <path fill="#e8e8ef" d="M216 152h48v18h-48z"/><path fill="#9a9aa8" d="M228 146h24v6h-24z"/><path fill="#ff8126" d="M250 158h8v4h-8z"/>
    <g transform="translate(160 137)"><g class="m-spin"><path fill="#6b34f0" d="M-16-32h32v8h8v8h8v32h-8v8h-8v8h-32v-8h-8v-8h-8v-32h8v-8h8z"/><path fill="#ab7dff" d="M-8-24h24v8h8v24h-8v-16H-8zM8 24h-24v-8h-8V-8h8V8H8z"/><path fill="#fff" d="M-8-8H8V8H-8z"/></g></g>
    <path class="m-blink" fill="#ab7dff" d="M14 40h8v8h-8zM20 120h6v6h-6zM298 70h8v8h-8zM294 150h6v6h-6zM304 26h6v6h-6z"/><path fill="#140b28" d="M0 184h320v16H0z"/>`,

  house: () => `<defs><linearGradient id="hs" x2="0" y2="1"><stop stop-color="#142a6b"/><stop offset="1" stop-color="#6fa8ff"/></linearGradient></defs><path fill="url(#hs)" d="M0 0h320v200H0z"/>
    <circle cx="268" cy="40" r="20" fill="#fff4cf"/><path fill="#fff" d="M40 30h4v4h-4zM100 18h4v4h-4zM210 24h4v4h-4zM60 70h4v4h-4zM296 90h4v4h-4z"/>
    <path fill="#3466b8" d="M0 150c50-34 100-30 160-10s110 0 160-14v74H0z"/>
    <path fill="#fbe9d2" d="M88 92h144v84H88z"/><path fill="#dcbf9f" d="M202 92h30v84h-30z"/><path fill="#a5324a" d="M196 34h20v36h-20z"/><path fill="#e8506a" d="M160 28 70 98h180z"/><path fill="#b8344f" d="m160 28 90 70h-32z"/>
    <path class="m-blink" fill="#ffd75e" d="M102 112h32v30h-32zM186 112h32v30h-32z"/><path stroke="#b57b3c" stroke-width="3" d="M118 112v30M102 127h32M202 112v30M186 127h32"/>
    <path fill="#2c4f9e" d="M145 122h30v54h-30z"/><circle cx="169" cy="150" r="2.500" fill="#ffd75e"/>
    <path class="m-bob" fill="#fff" d="M160 88c-22-13-18-29-8-29 4 0 7 3 8 6 1-3 4-6 8-6 10 0 14 16-8 29z"/>
    <path fill="#1f4a94" d="M0 176h320v24H0z"/><g><path fill="#ff8126" d="M40 142q12-10 24 0v44H40z"/><circle cx="52" cy="128" r="11" fill="#7a4a2c"/><path fill="#4be3a0" d="M70 160q8-7 17 0v26H70z"/><circle cx="78" cy="149" r="8" fill="#e8b48a"/><path fill="#ff5cad" d="M254 140q12-10 25 0v46h-25z"/><circle cx="266" cy="126" r="11" fill="#e8b48a"/><path fill="#ffd23f" d="M236 164q7-6 14 0v22h-14z"/><circle cx="243" cy="154" r="7" fill="#7a4a2c"/></g>`,
};

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

document.querySelectorAll('[data-site-version]').forEach(el => { el.textContent = SITE_VERSION; });

document.getElementById('cabinets').innerHTML = GAMES.map(g => `
  <li class="cab" id="${slug(g.name)}" style="--c:${esc(g.color)}">
    <h3 class="marquee">${esc(g.name)}</h3>
    <div class="screen"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ART[g.art]()}</svg></div>
    <div class="panel"><span class="stick" aria-hidden="true"></span><span class="chip">${esc(g.version)}</span><span class="chip status s-${slug(g.status)}">${esc(g.status)}</span></div>
    <div class="base"><p>${esc(g.blurb)}</p>${g.link
      ? `<a class="launch" href="${esc(g.link)}" target="_blank" rel="noopener" aria-label="Launch ${esc(g.name)} (opens in a new tab)">Launch</a>`
      : `<span class="nolink">${esc(g.note || 'Link pending')}</span>`}</div>
  </li>`).join('');

// The cube farm in the header: one cubicle per entry in GAMES, drawn in isometric
// projection. x runs down-right, y runs down-left, z is up.
{
  const COLS = Math.ceil(GAMES.length / 2), W = 170, H = 165;
  const pt = (x, y, z) => `${((x - y) * .866).toFixed(1)} ${((x + y) * .5 - z).toFixed(1)}`;
  const face = (fill, ...p) => `<path fill="${fill}" d="M${p.map(a => pt(...a)).join('L')}Z"/>`;
  const box = (x, y, w, d, h, top, left, right) =>
    face(left, [x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]) +
    face(right, [x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]) +
    face(top, [x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]);

  const cabinet = (x, y, c) => {
    const w = 62, a = x, b = x + w;
    // Side silhouette as [depth, height], front of the machine towards +y.
    const S = [[0, 0], [58, 0], [58, 58], [72, 66], [70, 76], [46, 84], [34, 136], [54, 140], [54, 164], [0, 164]];
    const strip = (i, fill) => face(fill, [a, y + S[i][0], S[i][1]], [b, y + S[i][0], S[i][1]], [b, y + S[i + 1][0], S[i + 1][1]], [a, y + S[i + 1][0], S[i + 1][1]]);
    const on = (i, u, v, inset = 0) => [a + u * w, y + S[i][0] + (S[i + 1][0] - S[i][0]) * v + inset, S[i][1] + (S[i + 1][1] - S[i][1]) * v];
    const quad = (i, u0, v0, u1, v1, fill) => face(fill, on(i, u0, v0), on(i, u1, v0), on(i, u1, v1), on(i, u0, v1));
    const [jx, jy] = pt(...on(4, .3, .5)).split(' ').map(Number);
    return `${strip(1, '#251a3e')}${quad(1, .2, .25, .8, .75, '#120b22')}${quad(1, .3, .45, .42, .66, c)}${quad(1, .58, .45, .7, .66, c)}
      ${strip(2, '#3a2a5e')}${strip(3, c)}${strip(4, '#4a3775')}${strip(5, '#0c0718')}${quad(5, .1, .1, .9, .92, c)}${quad(5, .1, .1, .9, .4, '#0004')}${quad(5, .22, .55, .42, .75, '#fff')}${quad(5, .56, .2, .74, .32, '#fff')}
      ${quad(4, .6, .3, .7, .7, '#fff')}${quad(4, .78, .3, .88, .7, '#fff')}
      <path d="M${jx} ${jy}v-13" stroke="#ddd" stroke-width="3"/><circle cx="${jx}" cy="${jy - 15}" r="5" fill="#ff3d5a"/>
      ${strip(7, c)}${quad(7, .12, .3, .88, .7, '#fff')}${strip(8, '#5a4590')}
      ${face('#171029', ...S.map(([d, z]) => [b, y + d, z]))}${face(c, ...[[8, 8], [48, 8], [48, 58], [36, 80], [24, 130], [24, 150], [8, 150]].map(([d, z]) => [b, y + d, z]))}${face('#171029', ...[[8, 40], [48, 20], [48, 34], [8, 54]].map(([d, z]) => [b, y + d, z]))}`;
  };

  const cells = GAMES.map((g, i) => {
    const x = (i % COLS) * W, y = Math.floor(i / COLS) * H, c = esc(g.color), t = 8, h = 74;
    return `<a href="#${slug(g.name)}" aria-label="${esc(g.name)}">
      ${face(i % 2 ? '#2b1d4a' : '#332357', [x, y, 0], [x + W, y, 0], [x + W, y + H, 0], [x, y + H, 0])}
      <g opacity=".5">${face(c, [x + 40, y + 78, 0], [x + 114, y + 78, 0], [x + 142, y + H - 6, 0], [x + 22, y + H - 6, 0])}</g>
      ${box(x, y, W, t, h, '#a493d6', '#564382', '#3b2c62')}${box(x, y + t, t, H - t, h, '#a493d6', '#564382', '#443370')}
      ${face('#ffd23f', [x + t, y + 116, 52], [x + t, y + 130, 52], [x + t, y + 130, 38], [x + t, y + 116, 38])}${face(c, [x + t, y + 92, 60], [x + t, y + 106, 60], [x + t, y + 106, 46], [x + t, y + 92, 46])}
      ${face(c, [x + 132, y + t, 58], [x + 152, y + t, 58], [x + 152, y + t, 34], [x + 132, y + t, 34])}
      <g class="machine">${cabinet(x + 46, y + 20, c)}</g></a>`;
  });
  const X = COLS * W, Y = 2 * H, slab = 22;
  const left = -Y * .866 - 10, width = (X + Y) * .866 + 20, top = -130, height = (X + Y) * .5 + slab + 136;
  document.getElementById('farm').innerHTML = `<svg viewBox="${left} ${top} ${width} ${height}" role="group" aria-label="A cube farm with an arcade cabinet in every cubicle">
    ${face('#1c1233', [0, Y, 0], [X, Y, 0], [X, Y, -slab], [0, Y, -slab])}${face('#130b25', [X, 0, 0], [X, Y, 0], [X, Y, -slab], [X, 0, -slab])}${cells.join('')}</svg>`;
}
