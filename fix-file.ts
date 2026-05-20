import fs from 'fs';

const filePath = './src/components/AdminPortal.tsx';
const content = fs.readFileSync(filePath, 'utf-8');
const lines = content.split('\n');

// Delete lines 727 to 755
// In 0-indexed: lines 726 to 754
lines.splice(726, 29); 

fs.writeFileSync(filePath, lines.join('\n'));
console.log('Deleted lines 698 to 709');
