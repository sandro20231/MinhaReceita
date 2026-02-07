// Importações

const express = require('express');
const app = express();
const db = require('./db/connection');
const bodyParser = require('body-parser');
// porta

const PORT = 3000;

// instruções use e set

app.use(bodyParser.urlencoded({ extended: false }))
app.use("/postagens", require('./rotas/rotaReceitas'))





// teste de rota
// app.get('/', (req, res) => {
//     res.send("Hello world!");
// })

// teste de conexão de banco
db.authenticate()
    .then(() => {
        console.log("O banco está conectado!")
    })
    .catch(err => console.log(err));
// escuta
db.sync()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`O express está escutando a porta ${PORT}`);
        })
    })