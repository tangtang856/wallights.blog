/**
 * Wallights.blog - Automated SEO Quality Audit Script
 * Checks all HTML files in the project for technical SEO conformity.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const DOMAIN = 'https://wallights.blog';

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
console.log(`\n=== Running SEO Audit on ${htmlFiles.length} HTML files ===\n`);

let totalIssues = 0;
const titles = new Map();
const auditResults = [];

htmlFiles.forEach(file => {
  const relFile = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
  const content = fs.readFileSync(file, 'utf-8');
  const fileIssues = [];

  // 1. Title Check
  const titleMatch = content.match(/<title>([^<]*)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    fileIssues.push('Missing <title>');
  } else {
    const title = titleMatch[1].trim();
    if (titles.has(title)) {
      fileIssues.push(`Duplicate Title found with ${titles.get(title)}: "${title}"`);
    } else {
      titles.set(title, relFile);
    }
  }

  // 2. Meta Description
  const descMatch = content.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    fileIssues.push('Missing or empty <meta name="description">');
  }

  // 3. H1 Check
  const h1Matches = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi);
  if (!h1Matches || h1Matches.length === 0) {
    fileIssues.push('Missing <h1>');
  } else if (h1Matches.length > 1) {
    fileIssues.push(`Multiple (${h1Matches.length}) <h1> tags detected`);
  }

  // 4. Canonical Check
  const canonicalMatch = content.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i);
  if (!canonicalMatch) {
    fileIssues.push('Missing <link rel="canonical">');
  } else {
    const canonical = canonicalMatch[1];
    if (!canonical.startsWith(DOMAIN)) {
      fileIssues.push(`Invalid canonical domain: ${canonical}`);
    }
    if (canonical.includes('localhost') || canonical.includes('127.0.0.1')) {
      fileIssues.push(`Localhost detected in canonical: ${canonical}`);
    }
  }

  // 5. Unreplaced template variables
  if (content.includes('{{') || content.includes('}}')) {
    fileIssues.push('Found unreplaced {{variable}} in content');
  }
  if (content.includes('undefined') && !content.includes('typeof AIRPORTS_DATA !== "undefined"')) {
    fileIssues.push('Literal "undefined" found in rendered page');
  }

  // 6. Schema JSON-LD Check
  if (!content.includes('application/ld+json')) {
    fileIssues.push('Missing JSON-LD Schema markup');
  }

  if (fileIssues.length > 0) {
    totalIssues += fileIssues.length;
    console.error(`[FAIL] ${relFile}`);
    fileIssues.forEach(iss => console.error(`   - ${iss}`));
    auditResults.push({ file: relFile, status: 'FAIL', issues: fileIssues });
  } else {
    auditResults.push({ file: relFile, status: 'PASS', issues: [] });
  }
});

console.log('\n----------------------------------------');
if (totalIssues === 0) {
  console.log(`[SEO AUDIT PASSED] All ${htmlFiles.length} pages verified with zero errors.`);
} else {
  console.error(`[SEO AUDIT FAILED] Detected ${totalIssues} issue(s) across pages.`);
  process.exit(1);
}

module.exports = { auditResults, totalIssues };
