import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const outDir = path.resolve(__dirname, '../src/data');

const SECTIONS = [
  { dir: '00_Master_Guides', title: 'Master Guides', badge: 'Encyclopedia' },
  { dir: '01_Learn_the_Basics', title: 'Learn the Basics', badge: 'Part 1' },
  { dir: '02_Basics_of_OOP', title: 'Basics of OOP', badge: 'Part 2' },
  { dir: '03_More_about_OOP', title: 'More about OOP', badge: 'Part 3' },
  { dir: '04_Core_and_Modern_Java', title: 'Core & Modern Java', badge: 'Part 4' },
  { dir: '05_Collections', title: 'Collections', badge: 'Part 5' },
  { dir: '06_Concurrency', title: 'Concurrency', badge: 'Part 6' },
  { dir: '07_Utilities', title: 'Utilities & Networking', badge: 'Part 7' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function extractHeadings(markdown) {
  const headings = [];
  let inCode = false;
  for (const line of markdown.split('\n')) {
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const rawText = match[2].replace(/[`*_]/g, '').trim();
      headings.push({ level, text: rawText, id: slugify(rawText) });
    }
  }
  return headings;
}

function parseNumberedBlocks(text) {
  const items = {};
  const lines = text.split('\n');
  let currentNum = null;
  let buffer = [];
  let inCode = false;

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
    }
    const startMatch = !inCode ? line.match(/^\s*(\d+)\.\s+(.*)$/) : null;
    if (startMatch) {
      if (currentNum !== null) {
        items[currentNum] = buffer.join('\n').trim();
      }
      currentNum = Number(startMatch[1]);
      buffer = [startMatch[2]];
    } else if (currentNum !== null) {
      buffer.push(line);
    }
  }
  if (currentNum !== null) {
    items[currentNum] = buffer.join('\n').trim();
  }
  return items;
}

function extractQuizItems(markdown) {
  // Look for Knowledge Test section
  const testMatch = markdown.match(/##\s+\d*\.?\s*Knowledge Test[\s\S]*$/i);
  if (!testMatch) return [];
  const section = testMatch[0];
  const detailsIndex = section.indexOf('<details>');
  if (detailsIndex === -1) return [];

  const questionsBlock = section.slice(0, detailsIndex);
  const detailsEnd = section.indexOf('</details>', detailsIndex);
  const answersBlock = detailsEnd !== -1
    ? section.slice(detailsIndex, detailsEnd)
    : section.slice(detailsIndex);

  const qMap = parseNumberedBlocks(questionsBlock);
  const aMap = parseNumberedBlocks(answersBlock);

  const items = [];
  for (const numStr of Object.keys(qMap)) {
    const num = Number(numStr);
    if (aMap[num]) {
      items.push({
        number: num,
        question: qMap[num],
        answer: aMap[num],
      });
    }
  }
  return items;
}

function stripMarkdownForSearch(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*`_\-|[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const sections = [];
const guides = [];

for (const sec of SECTIONS) {
  const secPath = path.join(rootDir, sec.dir);
  if (!fs.existsSync(secPath)) continue;

  const files = fs
    .readdirSync(secPath)
    .filter((f) => f.endsWith('.md'))
    .sort();

  const sectionGuides = [];
  for (const file of files) {
    const filePath = path.join(secPath, file);
    const rawContent = fs.readFileSync(filePath, 'utf8');
    // Ensure no blank lines inside <div class="diagram-frame">...</div> so CommonMark keeps the SVG intact
    const content = rawContent.replace(
      /<div class="diagram-frame">[\s\S]*?<\/div>/g,
      (block) => block.split('\n').filter((l) => l.trim() !== '').join('\n')
    );
    const titleMatch = content.match(/^#\s+(.+)$/m);
    const title = titleMatch
      ? titleMatch[1].replace(/\s+—.*$/, '').replace(/`/g, '').trim()
      : file.replace(/\.md$/, '').replace(/_/g, ' ');

    const wordCount = content.split(/\s+/).filter(Boolean).length;
    const readMinutes = Math.max(2, Math.ceil(wordCount / 220));
    const id = `${sec.dir}/${file.replace(/\.md$/, '')}`;
    const headings = extractHeadings(content);
    const quizItems = extractQuizItems(content);
    const plainText = stripMarkdownForSearch(content);

    const guide = {
      id,
      fileName: file,
      sectionId: sec.dir,
      sectionTitle: sec.title,
      sectionBadge: sec.badge,
      title,
      wordCount,
      readMinutes,
      headings,
      quizItems,
      plainText,
      content,
    };

    guides.push(guide);
    sectionGuides.push({
      id: guide.id,
      title: guide.title,
      readMinutes: guide.readMinutes,
      quizCount: guide.quizItems.length,
    });
  }

  sections.push({
    id: sec.dir,
    title: sec.title,
    badge: sec.badge,
    guides: sectionGuides,
  });
}

if (guides.length === 0 && fs.existsSync(path.join(outDir, 'guides.json'))) {
  console.log('No source .md folders found; keeping existing guides.json.');
  process.exit(0);
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'guides.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), sections, guides }, null, 2)
);

console.log(`Generated ${guides.length} guides across ${sections.length} sections.`);
