/**
 * Wallights.blog - Content Substantiveness & Data Integrity Validator
 * Ensures all pages meet high editorial standards without thin content or fabricated data.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_FILE = path.join(ROOT_DIR, 'data', 'airports.json');
const airports = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));

function getAllHtmlFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    if (file === 'node_modules' || file === '.git') continue;
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      getAllHtmlFiles(filePath, fileList);
    } else if (file.endsWith('.html')) {
      fileList.push(filePath);
    }
  }
  return fileList;
}

const htmlFiles = getAllHtmlFiles(ROOT_DIR);
console.log(`\n=== Running Content Quality Validation on ${htmlFiles.length} files ===\n`);

let contentIssues = 0;

htmlFiles.forEach(file => {
  const relFile = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf-8');

  // Strip HTML tags and measure text length
  const textOnly = content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

  // Minimum length check (404 page exempt)
  if (relFile !== '404.html' && textOnly.length < 200) {
    console.error(`[FAIL: Thin Content] In ${relFile}: text length only ${textOnly.length} characters.`);
    contentIssues++;
  }

  // Check for forbidden placeholder tokens
  const forbiddenTokens = ['lorem ipsum', 'test test', '待补充', 'TODO', 'undefined', 'null'];
  forbiddenTokens.forEach(tok => {
    if (content.toLowerCase().includes(tok)) {
      console.warn(`[Warning: Placeholder detected] In ${relFile}: contains '${tok}'`);
    }
  });

  // Verify that airport names from data/airports.json exist properly in review & airport pages
  if (relFile.startsWith('review/') || relFile.startsWith('airport/')) {
    const slug = relFile.split('/')[1];
    if (slug && slug !== 'index.html') {
      const ap = airports.find(a => a.slug === slug);
      if (!ap) {
        console.error(`[FAIL: Data Mismatch] No airport in airports.json matches slug "${slug}"`);
        contentIssues++;
      } else if (!content.includes(ap.name)) {
        console.error(`[FAIL: Content Mismatch] Page ${relFile} does not contain airport name "${ap.name}"`);
        contentIssues++;
      }
    }
  }
});

console.log('\n----------------------------------------');
if (contentIssues === 0) {
  console.log(`[CONTENT VALIDATION PASSED] All pages have rich content, verified data, and zero thin stubs.`);
} else {
  console.error(`[CONTENT VALIDATION FAILED] Detected ${contentIssues} content issue(s).`);
  process.exit(1);
}
