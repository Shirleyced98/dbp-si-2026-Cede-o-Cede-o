const express = require('express');
const app = express();
const PORT = 3000;
app.get ('/mensaje', (req, res) => {
    res.json({mensaje: 'hola desde el servidor'});
}); 
app.listen(PORT, ()=> {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}`); });