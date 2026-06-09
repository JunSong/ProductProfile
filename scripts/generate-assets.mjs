import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const outputDir = new URL("../public/assets/", import.meta.url);
const outputPath = fileURLToPath(outputDir);

const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const frame = (x, y, w, h, fill, stroke = "#151515", opacity = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="2" opacity="${opacity}"/>`;

const label = (text, x, y, size = 28, fill = "#151515", weight = 700) =>
  `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(text)}</text>`;

function svg(width, height, background, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${background}"/>
  <path d="M0 0H${width}M0 120H${width}M0 240H${width}M0 360H${width}M0 480H${width}M0 600H${width}M0 720H${width}M0 840H${width}M0 960H${width}M0 1080H${width}" stroke="#111" stroke-opacity=".06"/>
  <path d="M120 0V${height}M240 0V${height}M360 0V${height}M480 0V${height}M600 0V${height}M720 0V${height}M840 0V${height}M960 0V${height}M1080 0V${height}M1200 0V${height}M1320 0V${height}M1440 0V${height}M1560 0V${height}" stroke="#111" stroke-opacity=".06"/>
  ${body}
</svg>`;
}

function heroBoard() {
  const body = `
    <g transform="translate(130 110) rotate(-4 740 460)">
      ${frame(0, 0, 580, 720, "#fffaf2", "#111")}
      ${label("PRODUCT SYSTEM", 52, 82, 30)}
      <rect x="52" y="122" width="460" height="10" fill="#111"/>
      <rect x="52" y="160" width="220" height="220" fill="#3454d1"/>
      <rect x="296" y="160" width="216" height="220" fill="#f2c14e"/>
      <rect x="52" y="420" width="460" height="120" fill="#111"/>
      <rect x="76" y="450" width="210" height="16" fill="#f8f4ea"/>
      <rect x="76" y="486" width="330" height="12" fill="#f8f4ea" opacity=".72"/>
      <rect x="76" y="520" width="280" height="12" fill="#f8f4ea" opacity=".52"/>
      <rect x="52" y="582" width="120" height="60" fill="#d94a3a"/>
      <rect x="196" y="582" width="120" height="60" fill="#1f7a6d"/>
      <rect x="340" y="582" width="120" height="60" fill="#111"/>
    </g>
    <g transform="translate(780 164) rotate(5 350 360)">
      ${frame(0, 0, 760, 560, "#111111", "#111")}
      <rect x="46" y="48" width="668" height="86" fill="#f8f4ea"/>
      <rect x="76" y="80" width="250" height="18" fill="#111"/>
      <rect x="520" y="76" width="118" height="28" rx="14" fill="#d94a3a"/>
      <rect x="46" y="174" width="190" height="300" fill="#f8f4ea"/>
      <rect x="276" y="174" width="438" height="300" fill="#eef3f1"/>
      <path d="M322 398L392 314L468 352L548 240L642 302" fill="none" stroke="#3454d1" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="78" y="216" width="112" height="14" fill="#111"/>
      <rect x="78" y="258" width="86" height="14" fill="#111" opacity=".62"/>
      <rect x="78" y="300" width="124" height="14" fill="#111" opacity=".32"/>
    </g>
    <g transform="translate(1030 660) rotate(-2 260 220)">
      ${frame(0, 0, 520, 340, "#f2c14e", "#111")}
      <rect x="44" y="48" width="154" height="154" fill="#111"/>
      <rect x="230" y="48" width="246" height="36" fill="#111"/>
      <rect x="230" y="114" width="180" height="22" fill="#111" opacity=".56"/>
      <rect x="44" y="246" width="432" height="36" fill="#d94a3a"/>
    </g>
  `;

  return svg(1800, 1200, "#d9ddd8", body);
}

function atlas() {
  const bars = Array.from({ length: 9 }, (_, index) => {
    const x = 98 + index * 92;
    const h = [130, 196, 86, 244, 156, 286, 210, 122, 260][index];
    return `<rect x="${x}" y="${520 - h}" width="46" height="${h}" rx="10" fill="${index % 2 ? "#1f7a6d" : "#3454d1"}"/>`;
  }).join("");

  const body = `
    ${frame(66, 68, 1068, 664, "#fffdf7", "#111")}
    <rect x="66" y="68" width="1068" height="84" fill="#111"/>
    ${label("Atlas Console", 110, 122, 34, "#f8f4ea")}
    <rect x="860" y="100" width="150" height="18" rx="9" fill="#f2c14e"/>
    <rect x="110" y="204" width="260" height="140" rx="16" fill="#eef3f1" stroke="#111" stroke-width="2"/>
    <rect x="400" y="204" width="260" height="140" rx="16" fill="#f4efe0" stroke="#111" stroke-width="2"/>
    <rect x="690" y="204" width="360" height="140" rx="16" fill="#111"/>
    <rect x="728" y="248" width="198" height="16" fill="#f8f4ea"/>
    <rect x="728" y="286" width="260" height="12" fill="#f8f4ea" opacity=".5"/>
    ${bars}
    <path d="M106 622H1050" stroke="#111" stroke-width="3"/>
    <path d="M108 580C212 548 260 434 354 462C456 492 474 372 568 396C666 422 736 310 830 334C920 358 964 286 1050 246" fill="none" stroke="#d94a3a" stroke-width="10" stroke-linecap="round"/>
  `;

  return svg(1200, 800, "#cfd8d4", body);
}

function lumen() {
  const body = `
    <rect x="0" y="0" width="1200" height="800" fill="#111"/>
    <rect x="80" y="70" width="460" height="660" fill="#f8f4ea"/>
    <rect x="620" y="70" width="500" height="280" fill="#d94a3a"/>
    <rect x="620" y="410" width="238" height="320" fill="#f2c14e"/>
    <rect x="882" y="410" width="238" height="320" fill="#eef3f1"/>
    ${label("LUMEN", 132, 180, 82, "#111", 800)}
    <rect x="132" y="226" width="260" height="12" fill="#111"/>
    <rect x="132" y="290" width="156" height="156" fill="#111"/>
    <rect x="330" y="290" width="156" height="156" fill="#1f7a6d"/>
    <rect x="132" y="506" width="354" height="28" fill="#111"/>
    <rect x="132" y="562" width="244" height="18" fill="#111" opacity=".58"/>
    <path d="M704 262C754 154 844 138 898 210C948 278 1042 232 1080 132" fill="none" stroke="#f8f4ea" stroke-width="22" stroke-linecap="round"/>
    <rect x="674" y="474" width="132" height="132" fill="#111"/>
    <rect x="936" y="474" width="132" height="132" fill="#3454d1"/>
  `;

  return svg(1200, 800, "#111", body);
}

function mono() {
  const columns = Array.from({ length: 6 }, (_, index) => {
    const x = 96 + index * 168;
    return `<rect x="${x}" y="118" width="108" height="542" fill="${index % 2 ? "#f8f4ea" : "#111"}" opacity="${index % 2 ? ".94" : ".86"}"/>`;
  }).join("");

  const body = `
    <rect x="0" y="0" width="1200" height="800" fill="#3454d1"/>
    ${columns}
    <rect x="96" y="92" width="948" height="4" fill="#f2c14e"/>
    ${label("MONO FIELD NOTES", 96, 730, 42, "#f8f4ea", 800)}
    <rect x="274" y="162" width="276" height="180" fill="#d94a3a"/>
    <rect x="610" y="398" width="276" height="180" fill="#1f7a6d"/>
    <path d="M144 462H480M144 504H420M144 546H500M660 212H1008M660 254H944M660 296H986" stroke="#f2c14e" stroke-width="14"/>
  `;

  return svg(1200, 800, "#3454d1", body);
}

function studio() {
  const body = `
    ${frame(68, 56, 1064, 688, "#fffdf7", "#111")}
    <rect x="112" y="112" width="300" height="210" fill="#111"/>
    <rect x="452" y="112" width="280" height="210" fill="#eef3f1" stroke="#111" stroke-width="2"/>
    <rect x="772" y="112" width="316" height="210" fill="#f2c14e" stroke="#111" stroke-width="2"/>
    <rect x="112" y="376" width="470" height="276" fill="#d94a3a"/>
    <rect x="626" y="376" width="462" height="276" fill="#111"/>
    <path d="M162 530C250 454 322 586 410 500C470 442 514 470 542 424" fill="none" stroke="#f8f4ea" stroke-width="16" stroke-linecap="round"/>
    <rect x="668" y="430" width="236" height="20" fill="#f8f4ea"/>
    <rect x="668" y="486" width="326" height="16" fill="#f8f4ea" opacity=".68"/>
    <rect x="668" y="536" width="270" height="16" fill="#f8f4ea" opacity=".42"/>
    ${label("RESEARCH / SYSTEM / SHIP", 112, 708, 28, "#111", 800)}
  `;

  return svg(1200, 800, "#cfd8d4", body);
}

const assets = [
  ["hero-board.png", heroBoard()],
  ["project-atlas.png", atlas()],
  ["project-lumen.png", lumen()],
  ["project-mono.png", mono()],
  ["studio-process.png", studio()]
];

await mkdir(outputPath, { recursive: true });

await Promise.all(
  assets.map(([fileName, source]) =>
    sharp(Buffer.from(source))
      .png({ compressionLevel: 9 })
      .toFile(fileURLToPath(new URL(fileName, outputDir)))
  )
);

console.log(`Generated ${assets.length} portfolio assets.`);
