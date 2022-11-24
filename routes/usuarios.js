/* 
    path: /api/usuarios
*/


const { Router, response } = require('express');
const { getUsuarios } = require('../controllers/usuarios');

const { validarJWT } = require('../middlewares/validar-jwt');

const router = Router();


//POST: /
//validar email, password


router.get('/',validarJWT,getUsuarios);

module.exports = router;