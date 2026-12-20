import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const WIDTH = 595.28;
const HEIGHT = 841.89;
const MARGIN = 50;
const CONTENT_WIDTH = WIDTH - MARGIN * 2;

const GOLD = "0.68 0.52 0.26";
const INK = "0.11 0.11 0.12";
const MUTED = "0.38 0.37 0.35";
const RULE = "0.82 0.77 0.66";

const ops = [];

function escapePdf(value) {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function text(x, y, size, font, color, value, tracking = 0) {
  ops.push(
    `BT /${font} ${size} Tf ${color} rg ${tracking} Tc 1 0 0 1 ${x.toFixed(
      2,
    )} ${y.toFixed(2)} Tm (${escapePdf(value)}) Tj ET`,
  );
}

function rule(x1, y, x2, color = RULE, width = 0.7) {
  ops.push(
    `${color} RG ${width} w ${x1.toFixed(2)} ${y.toFixed(2)} m ${x2.toFixed(
      2,
    )} ${y.toFixed(2)} l S`,
  );
}

function wrap(value, maxChars) {
  const words = value.split(/\s+/);
  const lines = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

let y = HEIGHT - 58;

rule(MARGIN, y + 16, WIDTH - MARGIN, GOLD, 1.2);

text(MARGIN, y - 18, 29, "F2", INK, "SHUBHAM BHOSALE", 0.4);
y -= 38;

text(MARGIN, y, 9.5, "F1", GOLD, "JAVA BACKEND ENGINEER", 2.2);
y -= 17;

text(
  MARGIN,
  y,
  8.4,
  "F1",
  MUTED,
  "Pune, India  |  hello@shubhambhosale.dev",
);
y -= 12;
text(
  MARGIN,
  y,
  8.4,
  "F1",
  MUTED,
  "github.com/bshubham13  |  linkedin.com/in/shubham-bhosale-java",
);
y -= 17;
rule(MARGIN, y, WIDTH - MARGIN, RULE, 0.6);

function heading(label) {
  y -= 26;
  text(MARGIN, y, 8.6, "F2", GOLD, label, 1.8);
  y -= 6;
  rule(MARGIN, y, MARGIN + 42, GOLD, 0.9);
  y -= 15;
}

function paragraph(value, size = 9.4, leading = 13.2, maxChars = 96) {
  for (const line of wrap(value, maxChars)) {
    text(MARGIN, y, size, "F1", MUTED, line);
    y -= leading;
  }
}

function bullet(value, maxChars = 92) {
  const lines = wrap(value, maxChars);
  text(MARGIN, y, 9.2, "F2", GOLD, "-");
  for (const [index, line] of lines.entries()) {
    text(MARGIN + 12, y, 9.2, "F1", MUTED, line);
    if (index < lines.length - 1) y -= 12.2;
  }
  y -= 14.5;
}

heading("PROFILE");
paragraph(
  "I build secure backend systems - from legacy Spring applications to modern Spring Boot products. My work sits in production environments where behaviour must be preserved, security findings must be closed properly, and changes must remain understandable to the next engineer.",
);

heading("CORE SKILLS");
const skills = [
  ["Languages", "Java, TypeScript, SQL"],
  ["Backend", "Spring Boot, Spring, REST APIs, Flyway"],
  ["Data & Interface", "MySQL, React"],
  [
    "Security",
    "SCA and dependency remediation, authentication design, input validation",
  ],
  ["Tooling", "Git, GitHub, Docker basics, Maven"],
];

for (const [label, value] of skills) {
  text(MARGIN, y, 9, "F2", INK, label);
  const valueLines = wrap(value, 74);
  text(MARGIN + 100, y, 9, "F1", MUTED, valueLines[0]);
  for (const extra of valueLines.slice(1)) {
    y -= 12;
    text(MARGIN + 100, y, 9, "F1", MUTED, extra);
  }
  y -= 13.5;
}

heading("EXPERIENCE");
text(MARGIN, y, 11, "F2", INK, "Software Engineer - Java Backend");
y -= 13;
text(
  MARGIN,
  y,
  8.8,
  "F3",
  MUTED,
  "Enterprise production systems  |  Pune, India",
);
y -= 16;

bullet(
  "Build and enhance backend services and business logic on large retirement-domain production systems.",
);
bullet(
  "Own security remediation epics: dependency and SCA findings, authentication design, and input validation across service boundaries.",
);
bullet(
  "Modernize legacy Spring and XML configuration toward Spring Boot conventions while protecting existing production behaviour.",
);
bullet(
  "Debug and improve code in mature codebases where reliability matters more than novelty.",
);

heading("SELECTED PROJECT");
text(MARGIN, y, 11, "F2", INK, "PaisaSync - personal finance, reconciled");
y -= 13;
text(
  MARGIN,
  y,
  8.8,
  "F3",
  MUTED,
  "Java 21, Spring Boot 3.4.5, MySQL 8, Flyway, React 19, TypeScript, native Android (Java)",
);
y -= 16;

paragraph(
  "A personal finance system built around one rule: money is never a floating-point number. Every rupee is stored as integer paise and every transaction is classified as an expense, income, transfer, or loan.",
  9.2,
  12.8,
  94,
);

bullet(
  "Integer paise throughout; four-way transaction classification; budgets and analytics.",
);
bullet(
  "CSV/JSON export, backup and restore, and bank CSV import with duplicate protection.",
);
bullet(
  "132-test native Android suite covering the money-touching client flows.",
);

y -= 4;
text(
  MARGIN,
  y,
  9.2,
  "F3",
  GOLD,
  "Security is a default, not a sprint. Prefer boring, maintainable systems.",
);

y -= 6;
rule(MARGIN, 62, WIDTH - MARGIN, RULE, 0.6);
text(
  MARGIN,
  48,
  7.6,
  "F1",
  MUTED,
  "Shubham Bhosale  |  Java Backend Engineer  |  Pune, India  |  Available for product-based backend roles",
);

const content = ops.join("\n");
const objects = [];

function addObject(body) {
  objects.push(body);
}

addObject("<< /Type /Catalog /Pages 2 0 R >>");
addObject("<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
addObject(
  `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${WIDTH} ${HEIGHT}] /Resources << /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R >> >> /Contents 7 0 R >>`,
);
addObject(
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
);
addObject(
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
);
addObject(
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>",
);
addObject(
  `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}\nendstream`,
);

const header = "%PDF-1.4\n%âãÏÓ\n";
let pdf = header;
const offsets = [];

for (const [index, body] of objects.entries()) {
  offsets[index] = Buffer.byteLength(pdf, "latin1");
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
}

const xrefOffset = Buffer.byteLength(pdf, "latin1");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets) {
  pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

const output = resolve("public/Shubham-Bhosale-Resume.pdf");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, Buffer.from(pdf, "latin1"));
console.log(`Wrote ${output} (${Buffer.byteLength(pdf, "latin1")} bytes)`);