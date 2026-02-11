const { addUser, deleteUser, updateUser } = require("./dbService");
const { initDb } = require("./dbSetup");
const crypto = require("crypto");

const user = {
    id: crypto.randomUUID(),
    name: "dhruvin",
    age: "24",
    createAt: new Date().toLocaleString()
}

initDb();
addUser(user);
updateUser(id, { age: "25" })
deleteUser(id);

// Replace with the id of the user you want to update or delete
