/**********************************************************************
 * Objetivo: Arquivo responsável pela configuração da ferramenta Knex
 * Espectra
 * Data: 29/0/2026
 * Developer: Maria Cecilia
 * Versão: 1.0
 *********************************************************************/

module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: '127.0.0.1',
      user: 'root',
      password: '12345678', 
      database: 'db_ianes_doceria'
    }
  }
};