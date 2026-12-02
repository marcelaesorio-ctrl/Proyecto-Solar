const express = require('express');
const cors = require('cors');
const path = require('path');
const routes = require('./routes');
const { noEncontrado, manejarErrores } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());                                           // formato de intercambio: JSON
app.use(express.static(path.join(__dirname, '..', 'public')));     // sirve las páginas del frontend
app.get('/', (req, res) => res.redirect('/inicio2.html'));

app.use('/api', routes);
app.use('/api', noEncontrado);
app.use(manejarErrores);

module.exports = app;
