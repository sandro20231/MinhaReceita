const sequelize = require('sequelize');
const db = require('../db/connection');

const Receitas = db.define('Receita', {
    titulo: {
        type: sequelize.STRING
    },
    autor: {
        type: sequelize.STRING
    },
    quenteFria: {
        type: sequelize.STRING
    },
    tags: {
        type: sequelize.STRING
    },
    ingredientes: {
        type: sequelize.STRING
    },
    preparo: {
        type: sequelize.STRING
    },
    tempoPreAquecimento: {
        type: sequelize.STRING
    },
    temperaturaPreAquecimento: {
        type: sequelize.STRING
    },
    tempoForno: {
        type: sequelize.STRING
    },
    temperaturaForno: {
        type: sequelize.STRING
    },
    tempoGeladeira: {
        type: sequelize.STRING
    }
})
module.exports = Receitas;