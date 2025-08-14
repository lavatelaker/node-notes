const path = require('path');
console.log(`Current Directory: ${__dirname}`); // Current directory path
console.log(`Current File: ${__filename}`); // Current file path    
console.log(`Current File Name: ${path.basename(__filename)}`); // Current file name        
console.log(`Path Separator: ${path.sep}`); // Path separator (e.g., '/' or '\')
console.log(`Path Delimiter: ${path.delimiter}`); // Path delimiter (e.g., ':' or ';')
console.log(`Path to 'modules': ${path.join(__dirname, 'modules')}`); // Path to 'modules' directory
console.log(`Path to 'modules/path.js': ${path.resolve(__dirname, 'modules', 'path.js')}`); // Absolute path to 'modules/path.js'
console.log(`Is Absolute Path: ${path.isAbsolute(__dirname)}`); // Check if the path is absolute
console.log(`Normalized Path: ${path.normalize('/foo/bar//baz/asdf/quux/..')}`); // Normalize a path
console.log(`Parsed Path: ${JSON.stringify(path.parse(__filename), null, 2)}`); // Parse the current file path
console.log(`Relative Path from 'modules' to current file: ${path.relative(path.join(__dirname, 'modules'), __filename)}`); // Relative path from 'modules' to current file
console.log(`Directory Name of Current File: ${path.dirname(__filename)}`); // Directory name of the current file
console.log(`File Extension of Current File: ${path.extname(__filename)}`); // File extension of the current file
console.log(`Resolved Path: ${path.resolve('modules', 'path.js')}`); // Resolve the path to 'modules/path.js' from the current working directory
console.log(`Directory Name of 'modules/path.js': ${path.dirname(path.resolve('modules', 'path.js'))}`); // Directory name of 'modules/path.js'
console.log(`File Name of 'modules/path.js': ${path.basename(path.resolve('modules', 'path.js'))}`); // File name of 'modules/path.js'
console.log(`File Extension of 'modules/path.js': ${path.extname(path.resolve('modules', 'path.js'))}`); // File extension of 'modules/path.js'
console.log(`Path Format: ${JSON.stringify(path.format({ dir: __dirname, base: path.basename(__filename) }))}`); // Format a path object into a string
console.log(`Joined Path: ${path.join('modules', 'path.js')}`); // Join 'modules' and 'path.js' into a single path
console.log(`Relative Path to 'modules': ${path.relative(__dirname, path.join(__dirname, 'modules'))}`); // Relative path from current directory to 'modules'
console.log(`Is 'modules/os.js' an absolute path? ${path.isAbsolute(path.join(__dirname, 'modules', 'os.js'))}`); // Check if 'modules/os.js' is an absolute path
