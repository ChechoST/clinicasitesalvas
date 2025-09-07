// app.js
const express = require('express');
const cors = require('cors');
const app = express();
const medico = require('./vistas/MedicoRutas'); // Ajusta la ruta si es necesario
const pacienteruta = require('./vistas/PacienteRutas');
// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Rutas
app.use('/medicos', medico);
app.use('/pa', pacienteruta);
// Ruta base
app.get('/', (req, res) => {
    res.send('API de Médicos funcionando');
});

// Iniciar servidor
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});