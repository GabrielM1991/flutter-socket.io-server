const {response} = require('express');
const Usuario = require('../models/usuario');

const getUsuarios = async(req, res = response )=> {

    const desde = Number ( req.query.desde) || 0;
    const usuarios = await Usuario
            .find({_id: {$ne: req.uid}})//Aca busca todos los usuarios menos el id del usuario que esta haciendo la peticion ()
            .sort('-online')
            .skip(desde)
            .limit(20);

    res.json({
        ok:true,
        msg:'getUSuarios',
        usuarios,
    })

}

module.exports = {
    getUsuarios,
}