/*
 * Objetivo: Arquivo responsável pela validação das requisições
 * Data: 12/05/2026
 * Developer: Maria Cecilia
 * Versão: 1.0
 */

const usuarioDAO = require('../model/usuario.js')
const DEFAULT_MESSAGES = require('../modulo/config_messages.js')

const getAllUsers = async function () {
    let MESSAGES = JSON.parse(JSON.stringify(DEFAULT_MESSAGES))

    try {
        let resultUsers = await usuarioDAO.getListarUsuarios()

        if (resultUsers) {
            if (resultUsers.length > 0) {
                MESSAGES.DEFAULT_HEADER.status = MESSAGES.SUCCESS_REQUEST.status
                MESSAGES.DEFAULT_HEADER.status_code = MESSAGES.SUCCESS_REQUEST.status_code
                MESSAGES.DEFAULT_HEADER.items.usuarios = resultUsers

                return MESSAGES.DEFAULT_HEADER //200
            } else {
                return MESSAGES.ERROR_NOT_FOUND //404
            }
        } else {
            return MESSAGES.ERROR_INTERNAL_SERVER_MODEL //500
        }
    } catch (error) {
        return MESSAGES.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const getUserById = async function (id) {
    let MESSAGES = JSON.parse(JSON.stringify(DEFAULT_MESSAGES))

    try {
        if (!isNaN(id) && id != '' && id != null && id > 0) {
            let resultUser = await usuarioDAO.getUsuarioById(Number(id))

            if (resultUser) {
                MESSAGES.DEFAULT_HEADER.status = MESSAGES.SUCCESS_REQUEST.status
                MESSAGES.DEFAULT_HEADER.status_code = MESSAGES.SUCCESS_REQUEST.status_code
                MESSAGES.DEFAULT_HEADER.items.usuario = resultUser

                return MESSAGES.DEFAULT_HEADER //200
            } else {
                return MESSAGES.ERROR_NOT_FOUND //404
            }

        } else {
            MESSAGES.ERROR_REQUIRED_FIELDS.message += ' [ID incorreto]'
            return MESSAGES.ERROR_REQUIRED_FIELDS //400
        }

    } catch (error) {
        return MESSAGES.ERROR_INTERNAL_SERVER_CONTROLLER //500
    }
}

const loginUser = async function (usuario) {
    let MESSAGES = JSON.parse(JSON.stringify(DEFAULT_MESSAGES))
    
    try{

        if(
            usuario.cpf == null ||
            usuario.cpf == '' ||
            usuario.senha == null ||
            usuario.senha == ''
        ){
            return MESSAGES.ERROR_REQUIRED_FIELDS
        }

        const resultUser = await usuarioDAO.loginUsuario(usuario.cpf)

        if(!resultUser){

            return MESSAGES.ERROR_NOT_FOUND
        }

        if(resultUser.senha != usuario.senha){

            return {
                status: false,
                status_code: 401,
                message: 'Senha incorreta'
            }
        }

        MESSAGES.DEFAULT_HEADER.status = true
        MESSAGES.DEFAULT_HEADER.status_code = 200
        MESSAGES.DEFAULT_HEADER.items.usuario = resultUser

        return MESSAGES.DEFAULT_HEADER

    }catch(error){

        return MESSAGES.ERROR_INTERNAL_SERVER_CONTROLLER

    }

}

const insertUser = async function (usuario) {
    let MESSAGES = JSON.parse(JSON.stringify(DEFAULT_MESSAGES))

    try {
        if (
            usuario.nome == "" ||
            usuario.nome == null ||
            usuario.cpf == "" ||
            usuario.cpf == null ||
            usuario.senha == "" ||
            usuario.senha == null
        ) {
            return MESSAGES.ERROR_REQUIRED_FIELDS
        }

        if (usuario.cpf.length != 14) {
            MESSAGES.ERROR_REQUIRED_FIELDS.message +=
                ' [CPF inválido]'

            return MESSAGES.ERROR_REQUIRED_FIELDS
        }

        let resultUser = await usuarioDAO.postUsuario(usuario)

        if (resultUser) {
            MESSAGES.DEFAULT_HEADER.status =
                MESSAGES.SUCCESS_CREATED_ITEM.status

            MESSAGES.DEFAULT_HEADER.status_code =
                MESSAGES.SUCCESS_CREATED_ITEM.status_code

            MESSAGES.DEFAULT_HEADER.message =
                MESSAGES.SUCCESS_CREATED_ITEM.message

            return MESSAGES.DEFAULT_HEADER

        } else {
            return MESSAGES.ERROR_INTERNAL_SERVER_MODEL
        }
    } catch (error) {
        return MESSAGES.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const updateUser = async function (usuario) {
    let MESSAGES = JSON.parse(JSON.stringify(DEFAULT_MESSAGES))

    try {
        if (
            usuario.id == null ||
            usuario.id == '' ||
            isNaN(usuario.id) ||
            usuario.nome == null ||
            usuario.nome == '' ||
            usuario.cpf == null ||
            usuario.cpf == '' ||
            usuario.senha == null ||
            usuario.senha == ''
        ) {
            return MESSAGES.ERROR_REQUIRED_FIELDS
        }

        let resultUser = await usuarioDAO.updateUsuario(usuario)

        if (resultUser) {

            MESSAGES.DEFAULT_HEADER.status =
                MESSAGES.SUCCESS_UPDATED_ITEM.status

            MESSAGES.DEFAULT_HEADER.status_code =
                MESSAGES.SUCCESS_UPDATED_ITEM.status_code

            MESSAGES.DEFAULT_HEADER.message =
                MESSAGES.SUCCESS_UPDATED_ITEM.message

            return MESSAGES.DEFAULT_HEADER

        } else {

            return MESSAGES.ERROR_INTERNAL_SERVER_MODEL

        }
    } catch (error) {
        return MESSAGES.ERROR_INTERNAL_SERVER_CONTROLLER
    }
}

const deleteUser = async function (id) {
    let MESSAGES = JSON.parse(JSON.stringify(DEFAULT_MESSAGES))

    try {

        if (
            id == null ||
            id == '' ||
            isNaN(id) ||
            Number(id) <= 0
        ) {

            return MESSAGES.ERROR_REQUIRED_FIELDS

        }

        let resultUser = await usuarioDAO.deleteUsuario(Number(id))

        if (resultUser) {

            MESSAGES.DEFAULT_HEADER.status = MESSAGES.SUCCESS_DELETED_ITEM.status

            MESSAGES.DEFAULT_HEADER.status_code = MESSAGES.SUCCESS_DELETED_ITEM.status_code

            MESSAGES.DEFAULT_HEADER.message = MESSAGES.SUCCESS_DELETED_ITEM.message

            return MESSAGES.DEFAULT_HEADER

        } else {

            return MESSAGES.ERROR_INTERNAL_SERVER_MODEL

        }

    } catch (error) {

        return MESSAGES.ERROR_INTERNAL_SERVER_CONTROLLER

    }

}

module.exports = {
    getAllUsers,
    getUserById,
    loginUser,
    insertUser,
    updateUser,
    deleteUser
}

