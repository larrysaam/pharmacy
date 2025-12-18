const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

// Optionally, export loaded env variables
module.exports = process.env;
