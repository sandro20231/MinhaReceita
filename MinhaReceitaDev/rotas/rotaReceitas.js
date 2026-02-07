const express = require('express');
const rota = express.Router();
const Receita = require('../models/Receita');

rota.get('/', (req, res) => {
    res.send("deu certo!")
})


rota.post('/add', (req, res) => {
    let { titulo, autor, quenteFria, tags, ingredientes, preparo, tempoPreAquecimento, temperaturaPreAquecimento, tempoForno, temperaturaForno, tempoGeladeira } = req.body

    Receita.create({
        titulo,
        autor,
        quenteFria,
        tags,
        ingredientes,
        preparo,
        tempoPreAquecimento,
        tempoForno,
        temperaturaForno,
        temperaturaPreAquecimento,
        tempoGeladeira
    })
        .then(() => {
            res.redirect('/postagens')
        })
        .catch(err => console.log(err));

})

module.exports = rota;
