const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');

// Fix chat endpoints
content = content.replace(/fetch\(`\$\{API_URL\}\/chat`, \{([\s\S]*?)body:/g, (match, p1) => {
    // If it doesn't already have headers, add them
    if (p1.includes('headers:')) {
        return `fetch(\`${"${API_URL}"}/chat\`, {` + p1.replace(/headers:\s*\{/, "headers: {\n                'x-app-auth': 'sahchar-app-client-secure-2026',") + 'body:';
    } else {
        return `fetch(\`${"${API_URL}"}/chat\`, {
            headers: {
                'Content-Type': 'application/json',
                'x-app-auth': 'sahchar-app-client-secure-2026'
            },
            ` + p1 + `body:`;
    }
});

// Fix image/video generator endpoints
content = content.replace(/fetch\(`\$\{API_URL\}\/generate`, \{([\s\S]*?)body:/g, (match, p1) => {
    return `fetch(\`${"${API_URL}"}/generate\`, {
            headers: {
                'Content-Type': 'application/json',
                'x-app-auth': 'sahchar-app-client-secure-2026'
            },
            ` + p1 + `body:`;
});

// Write it back
fs.writeFileSync('index.html', content);
console.log('Fixed API headers in index.html');