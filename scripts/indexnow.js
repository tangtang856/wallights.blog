/**
 * Wallights.blog - Bing IndexNow Automated Push Utility
 * Submits newly created or modified URLs to Bing and Yandex via IndexNow API.
 * Uses native Node.js https module - Zero external dependencies.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

const HOST = 'wallights.blog';
const KEY = '24f9c0e5a8bc43d1a8e3290b';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ROOT_DIR = path.resolve(__dirname, '..');

// Check that the verification file exists locally
const localKeyPath = path.join(ROOT_DIR, `${KEY}.txt`);
if (!fs.existsSync(localKeyPath)) {
  console.error(`[Error] Local key verification file missing: ${localKeyPath}`);
  process.exit(1);
}

// Function to send POST request to IndexNow
function submitToIndexNow(urlList, retryCount = 2) {
  const payload = JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urlList
  });

  const options = {
    hostname: 'api.indexnow.org',
    port: 443,
    path: '/IndexNow',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(payload)
    }
  };

  console.log(`\n=== Submitting ${urlList.length} URL(s) to IndexNow (${options.hostname}) ===`);
  console.log(`Host: ${HOST}`);
  console.log(`Key: ${KEY}`);
  console.log(`KeyLocation: ${KEY_LOCATION}`);

  const req = https.request(options, (res) => {
    let responseBody = '';
    res.on('data', (chunk) => { responseBody += chunk; });
    res.on('end', () => {
      console.log(`\nHTTP Response Code: ${res.statusCode} ${res.statusMessage}`);
      if (res.statusCode === 200) {
        console.log('[Success] URLs submitted successfully (200 OK).');
      } else if (res.statusCode === 202) {
        console.log('[Accepted] URLs received and queued for processing (202 Accepted).');
      } else if (res.statusCode === 400) {
        console.error('[Error 400] Bad Request. Invalid format or parameters.');
      } else if (res.statusCode === 403) {
        console.error('[Error 403] Forbidden. Key not found, key not valid, or keyLocation mismatch.');
      } else if (res.statusCode === 422) {
        console.error('[Error 422] Unprocessable Entity. URLs do not belong to the host.');
      } else if (res.statusCode === 429) {
        console.warn('[Warning 429] Too Many Requests. Rate limited.');
      } else {
        console.log(`[Response] ${responseBody || 'No response body'}`);
      }

      console.log('\nNote: IndexNow receipt confirms search engines have received your URL update notifications.');
      console.log('Bing indexing takes into account page quality, relevance and technical health before showing in search results.');
    });
  });

  req.on('error', (e) => {
    console.error(`[Network Error] ${e.message}`);
    if (retryCount > 0) {
      console.log(`Retrying in 2 seconds... (${retryCount} retries left)`);
      setTimeout(() => submitToIndexNow(urlList, retryCount - 1), 2000);
    } else {
      console.error('[Failure] Max retries exceeded.');
    }
  });

  req.write(payload);
  req.end();
}

// Read URLs from sitemap.xml or parse arguments
const sitemapPath = path.join(ROOT_DIR, 'sitemap.xml');
let targetUrls = [];

// CLI argument support
const args = process.argv.slice(2);
if (args.length > 0 && args[0].startsWith('http')) {
  // Single or custom URL passed
  targetUrls = args;
} else if (fs.existsSync(sitemapPath)) {
  const content = fs.readFileSync(sitemapPath, 'utf-8');
  const matches = content.match(/<loc>(https:\/\/[^<]+)<\/loc>/g);
  if (matches) {
    targetUrls = matches.map(m => m.replace(/<\/?loc>/g, ''));
  }
} else {
  // Fallback core URLs
  targetUrls = [
    `https://${HOST}/`,
    `https://${HOST}/recommend/`,
    `https://${HOST}/ranking/overall/`,
    `https://${HOST}/ranking/value/`,
    `https://${HOST}/compare/`
  ];
}

console.log(`Found ${targetUrls.length} candidate URLs for IndexNow submission.`);
if (process.argv.includes('--dry-run')) {
  console.log('[Dry-Run Mode] No requests sent. Target URLs:');
  console.log(targetUrls);
} else {
  // Submit URLs (IndexNow recommends submitting batches up to 10,000 URLs per call)
  submitToIndexNow(targetUrls.slice(0, 50));
}
