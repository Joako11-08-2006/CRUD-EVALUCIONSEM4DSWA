const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use(require('./routes/userRoutes'));
app.use(require('./routes/externalRoutes'));
app.use(require('./routes/testRoutes'));

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));