const path = require ('path');

console.log("File Name:", path.basename(__filename));
console.log("Directory Name:", path.dirname(__filename));
console.log("Extension:", path.extname(__filename));
console.log("Parsed path:", path.parse(__filename));