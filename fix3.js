const fs = require('fs');
const path = require('path');

function getFiles(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory() && !file.includes('.gemini') && !file.includes('node_modules')) {
            results = results.concat(getFiles(file));
        } else {
            if (file.endsWith('.html') || file.endsWith('.js') || file.endsWith('.css')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = getFiles(__dirname);
let updated = 0;

files.forEach(file => {
    try {
        let content = fs.readFileSync(file, 'utf8');
        let newContent = content;
        
        // Target specifically the phone number representation:
        newContent = newContent.replace(/9123-0754/g, '9123-0754');
        newContent = newContent.replace(/91230754/g, '91230754');
        
        if (content !== newContent) {
            fs.writeFileSync(file, newContent, 'utf8');
            updated++;
            console.log('Updated phone in', file);
        }
    } catch (e) {
        console.error('Error on', file, e);
    }
});

console.log('Total files updated with new phone number:', updated);
