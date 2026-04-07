const fs = require('fs');
const path = './data/users.json';

const readData = () => JSON.parse(fs.readFileSync(path));
const writeData = (data) => fs.writeFileSync(path, JSON.stringify(data, null, 2));

exports.getUsers = (req, res) => res.json(readData());

exports.getUserById = (req, res) => {
    const user = readData().find(u => u.id == req.params.id);
    if (!user) return res.status(404).json({ error: "No encontrado" });
    res.json(user);
};

exports.createUser = (req, res) => {
    const { nombre, descripcion } = req.body;
    if (!nombre) return res.status(400).json({ error: "Nombre requerido" });

    const users = readData();
    const newUser = { id: Date.now(), nombre, descripcion };
    users.push(newUser);
    writeData(users);

    res.json(newUser);
};

exports.updateUser = (req, res) => {
    const users = readData();
    const index = users.findIndex(u => u.id == req.params.id);

    if (index === -1) return res.status(404).json({ error: "No encontrado" });

    users[index] = { ...users[index], ...req.body };
    writeData(users);

    res.json(users[index]);
};

exports.deleteUser = (req, res) => {
    let users = readData();
    users = users.filter(u => u.id != req.params.id);
    writeData(users);
    res.json({ mensaje: "Eliminado" });
};

exports.filterUsers = (req, res) => {
    const { nombre = "" } = req.query;
    const users = readData();

    const result = users.filter(u =>
        u.nombre.toLowerCase().includes(nombre.toLowerCase())
    );

    res.json(result);
};