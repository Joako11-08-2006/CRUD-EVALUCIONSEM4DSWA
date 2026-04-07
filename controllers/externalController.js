const axios = require('axios');

exports.getExternalUsers = async (req, res) => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');

    const data = response.data.map(u => ({
        nombre: u.name,
        email: u.email,
        ciudad: u.address.city
    }));

    res.json(data);
};