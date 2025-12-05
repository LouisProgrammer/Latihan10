const bcrypt = require('bcryptjs');
const hash = bcrypt.hashSync('abcdef', 10);
console.log(hash);