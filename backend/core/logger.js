// Import picocolors
import pc from 'picocolors'; 
// If backend uses CommonJS, use:
// const pc = require('picocolors');

// Success messages
export const logSuccess = (message) => console.log(pc.green(`✅ ${message}`));

// Error messages
export const logError = (message) => console.log(pc.red(`❌ ${message}`));

// Warning messages
export const logWarning = (message) => console.log(pc.yellow(`⚠️ ${message}`));

// Info messages
export const logInfo = (message) => console.log(pc.cyan(`ℹ️ ${message}`));
