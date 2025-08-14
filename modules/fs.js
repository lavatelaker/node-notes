const FS = require('fs');
const PATH = require('path');

const fileone = PATH.join(__dirname, 'files', 'one.txt'); // Path to 'one.txt' in the 'files' directory
const filetwo = PATH.join(__dirname, 'files', 'two.txt'); // Path to 'two.txt' in the 'files' directory

FS.writeFileSync(fileone, 'This is the content of one.txt', 'utf-8', { flag: 'a' }); // Write content to 'one.txt' in the 'files' directory;

const text = FS.readFileSync(fileone, 'utf-8'); // Read the content of 'text.txt' synchronously
// Assuming text.txt contains a string
console.log(text); 

// S