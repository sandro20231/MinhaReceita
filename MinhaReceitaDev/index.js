// Importações

const express = require('express');
const app = express();

// porta

const PORT = 3000;

// escuta

app.listen(PORT, () => {
    console.log(`O express está escutando a porta ${PORT}`);
})
// teste de rota
app.get('/', (req, res) => {
    res.send("Hello world!");
})
