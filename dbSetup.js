const path = require('path');
const fs = require('fs');

const dbDir = path.join(__dirname, 'db');
const dbFile = path.join(dbDir, 'db.json');

function initDb() {

    if (!fs.existsSync(dbDir)) {
        fs.mkdirSync(dbDir);
        console.log("DB folder created");
    }

    if (!fs.existsSync(dbFile)) {
        fs.writeFileSync(dbFile, JSON.stringify([], null, 2));
        console.log("db.json file created");
    }

}

module.exports = {
    initDb,
    dbFile
}