/*
 * Objetivo: Arquivo da camada de modelagem, responsável pelo CRUD de usuário
 * Data: 12/05/2026
 * Developer: Maria Cecilia
 * Versão: 1.0
 */

const db = require("../database/db.js")

const getUsuarioById = async function (id) {
    try {
        
        const sql = 'SELECT * FROM tb_usuario WHERE id = ?'

        const resultado = await db.raw('SELECT * FROM tb_usuario WHERE id = ?', [id]);
        return resultado[0][0];

    } catch (error) {
        console.error("Erro ao buscar usuário:", error);
        throw error;
    }
}

module.exports = {
    getUsuarioById
};