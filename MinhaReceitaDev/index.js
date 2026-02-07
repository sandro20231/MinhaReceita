// Importações

const express = require('express');
const app = express();
const db = require('./db/connection')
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

// teste de conexão de banco
db.authenticate()
    .then(() => {
        console.log("O banco está conectado!")
    })
    .catch(err => console.log(err));