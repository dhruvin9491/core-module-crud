const fs = require('fs');
const { dbFile } = require('./dbSetup');

function readData() {
    return JSON.parse(fs.readFileSync(dbFile, 'utf-8'));
}

function writeData(users) {
    fs.writeFileSync(dbFile, JSON.stringify(users, null, 2));
}

function addUser(user) {
    const users = readData();
    users.push(user);
    writeData(users);

    console.log("User added successfully");
}

function updateUser(id, newUser) {
    const users = readData();
    const index = users.findIndex(
        (user) => user.id === id
    );

    if (index === -1) {
        console.log('User not found to update');
        return;
    }

    users[index] = { ...users[index], ...newUser };
    writeData(users);

    console.log("User updated successfully");
}

function deleteUser(id) {
    const users = readData();
    const index = users.findIndex(
        (user) => user.id === id
    );

    if (index === -1) {
        console.log('User not found to delete');
        return;
    }
    users.splice(index, 1);
    writeData(users);

    console.log("User deleted successfully");
}

module.exports = {
    addUser,
    deleteUser,
    updateUser
}