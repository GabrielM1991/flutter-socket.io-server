/*
    Path: /api/mensajes
*/



const { Router, response } = require('express');
const { obtenerChat } = require('../controllers/mensaje');

const { validarJWT } = require('../middlewares/validar-jwt');

const router = Router();


//POST: /
//validar email, password


router.get('/:de',validarJWT,obtenerChat);

module.exports = router;