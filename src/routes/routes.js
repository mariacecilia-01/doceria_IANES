const express = require('express')
const router = express.Router()

const usuarioController = require('../controller/controllerUsuario')

router.get(
    '/usuario/:id', usuarioController.getUserById
)

module.exports = router