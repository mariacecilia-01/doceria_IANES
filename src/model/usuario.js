/*
 * Objetivo: Arquivo da camada de modelagem, responsável pelo CRUD de usuário
 * Data: 12/05/2026
 * Developer: Maria Cecilia
 * Versão: 1.0
 */

const db = require("../../database/db.js")

const getListarUsuarios = async function () {
    try {
        const sql = 'SELECT * FROM tb_usuario'
        const resultado = await db.raw(sql)
        return resultado[0] 
    } catch (error) {
        console.error("Erro ao listar usuários:", error)
        throw error
    }
}

const getUsuarioById = async function (id) {
    try {
        
        const sql = 'SELECT * FROM tb_usuario WHERE id = ?'

        const resultado = await db.raw('SELECT * FROM tb_usuario WHERE id = ?', [id])
        return resultado[0][0];

    } catch (error) {
        console.error("Erro ao buscar usuário:", error)
        throw error
    }
}

const loginUsuario = async function (cpf) {
    try{

        const sql = `
            SELECT *
            FROM tb_usuario
            WHERE cpf = ?
        `

        const result = await db.raw(sql,[cpf])

        return result[0][0]

    }catch(error){
        return false
    }
}

const postUsuario = async function (usuario) {
    try {
        const sql = `INSERT INTO tb_usuario (
        nome,
        cpf,
        email,
        senha
        ) VALUES (
            ?, ?, ?, ? 
        )`

        const result = await db.raw(sql, [
            usuario.nome,
            usuario.cpf,
            usuario.email,
            usuario.senha
        ])

        return result

    } catch (error) {
        console.log(error)
        return false
    } 
}

const updateUsuario = async function (usuario) {
    try {
        const sql = `
            UPDATE tb_usuario
            SET
                nome = ?,
                cpf = ?,
                email = ?,
                senha = ?
            WHERE id = ?
        `

        const result = await db.raw(sql, [
            usuario.nome,
            usuario.cpf,
            usuario.email,
            usuario.senha,
            usuario.id
        ])

        return result
    } catch (error) {
        console.log(error)
        return false
    }
}

const deleteUsuario = async function (id) {
    try {
        const sql = `
            DELETE FROM tb_usuario
            WHERE id = ?
        `
        const result = await db.raw(sql, [id])

        return result
    } catch (error) {
        console.log(error)
        return false

    }
}



module.exports = {
    getUsuarioById,
    getListarUsuarios,
    loginUsuario,
    postUsuario,
    updateUsuario,
    deleteUsuario
};