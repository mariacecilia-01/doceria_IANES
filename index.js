/*
Objetivo: arquivo responsável pelo funcionamento da API.
Nome do projeto: Doceria IANES.
Autor: Maria Cecilia
Data:29/05/2026
Versão: 1.0
*/

const express = require('express')
const app = express();
const PORT = 8080;

app.use(express.json());