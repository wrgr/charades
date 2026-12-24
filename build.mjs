import fs from 'node:fs';
const library=JSON.parse(fs.readFileSync('library.json','utf8'));
const cards=library.cards;if(!Array.isArray(cards)||new Set(cards.map(c=>c.id)).size!==cards.length||new Set(cards.map(c=>c.prompt.toLowerCase())).size!==cards.length)throw Error('Invalid or duplicate cards');
if(cards.some(c=>!['kids','easy','hard'].includes(c.difficulty)||!c.id||!c.prompt||!Array.isArray(c.tags)))throw Error('Missing tags or invalid difficulty');
const html=fs.readFileSync('index.html','utf8');const updated=html.replace(/const cards=.*?;\nconst key=/s,()=> 'const cards='+JSON.stringify(cards).replace(/</g,'\\u003c')+';\nconst key=');if(!updated.includes('const cards='))throw Error('Missing embedded library');fs.writeFileSync('index.html',updated);console.log(cards.length+' unique cards embedded');
