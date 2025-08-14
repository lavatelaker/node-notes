const os = require('os');
console.log(`Operating System: ${os.type()}`); // Windows_NT
console.log(`OS Version: ${os.release()}`); // 10.0.19042
console.log(`Platform: ${os.platform()}`); // win32
console.log(`Total Memory: ${os.totalmem() / (1024 * 1024)} MB`);
console.log(`Free Memory: ${os.freemem() / (1024 * 1024)} MB`);
console.log(`CPU Architecture: ${os.arch()}`);  //64-bit
console.log(`CPU Info: ${JSON.stringify(os.cpus(), null, 2)}`);// Array of CPU info
console.log(`Network Interfaces: ${JSON.stringify(os.networkInterfaces(), null, 2)}`); // Network interfaces info
console.log(`Uptime: ${os.uptime()/60} Minutes`); // System uptime in seconds  
console.log(`Home Directory: ${os.homedir()}`); // User's home directory // C:\Users\Lenovo
console.log(`Temporary Directory: ${os.tmpdir()}`); // Temporary directory path // C:\Users\Lenovo\AppData\Local\Temp
console.log(`Hostname: ${os.hostname()}`); // Hostname of the system // Lenovo
console.log(`User Info: ${JSON.stringify(os.userInfo(), null, 2)}`); // User information
console.log(`Endianness: ${os.endianness()}`); // Endianness    // 'LE' for Little Endian
console.log(`Load Average: ${os.loadavg()}`); // Load average for the last 1, 5, and 15 minutes
console.log(`Release Date: ${os.release()}`); // Release date of the OS // 10.0.19042   