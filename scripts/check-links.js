/**
 * Wallights.blog - Internal Link Integrity & Relative Path Validator
 * Verifies all <a> href and <link>/<script>/<img> src attributes across all HTML files.
 * Enforces strict relative path compliance (no root-relative leading slash paths).
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');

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
console.log(`\n=== Checking links in ${htmlFiles.length} HTML files ===\n`);

let totalLinkIssues = 0;
let totalCheckedLinks = 0;

htmlFiles.forEach(file => {
  const relFile = path.relative(ROOT_DIR, file).replace(/\\/g, '/');
  const fileDir = path.dirname(file);
  const content = fs.readFileSync(file, 'utf-8');

  // Match href and src
  const linkRegex = /(?:href|src)=["']([^"']+)["']/gi;
  let match;

  while ((match = linkRegex.exec(content)) !== null) {
    const rawUrl = match[1].trim();

    // Skip external URLs, mailto, tel, javascript, internal fragment-only links (#), and data URIs
    if (
      rawUrl.startsWith('http://') ||
      rawUrl.startsWith('https://') ||
      rawUrl.startsWith('mailto:') ||
      rawUrl.startsWith('tel:') ||
      rawUrl.startsWith('javascript:') ||
      rawUrl.startsWith('#') ||
      rawUrl.startsWith('data:')
    ) {
      continue;
    }

    totalCheckedLinks++;

    // 1. Strict Relative Path Check: NO LEADING SLASH ALLOWED
    if (rawUrl.startsWith('/')) {
      console.error(`[FAIL: Absolute Path] In ${relFile}: "${rawUrl}" starts with a leading slash! Must be relative.`);
      totalLinkIssues++;
      continue;
    }

    // 2. Target File Existence Check
    // Strip hash or query string
    const cleanPath = rawUrl.split('#')[0].split('?')[0];
    if (!cleanPath) continue; // Pure hash like #section

    const targetFullPath = path.resolve(fileDir, cleanPath);
    if (!fs.existsSync(targetFullPath)) {
      console.error(`[FAIL: Broken Link] In ${relFile}: target file "${cleanPath}" does not exist on disk! (Resolved: ${targetFullPath})`);
      totalLinkIssues++;
    }
  }
});

console.log('\n----------------------------------------');
console.log(`Total internal relative links checked: ${totalCheckedLinks}`);
if (totalLinkIssues === 0) {
  console.log(`[LINK CHECK PASSED] All links are 100% relative and verified to exist on disk.`);
} else {
  console.error(`[LINK CHECK FAILED] Found ${totalLinkIssues} link issue(s).`);
  process.exit(1);
}
