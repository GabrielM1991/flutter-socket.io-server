
const Mensaje = require('../models/mensaje');
const Usuario = require('../models/usuario');



const usuarioConectado = async  (uid ='') => {
    const usuario1 = await Usuario.findById(uid);
    usuario1.online = true;


    await usuario1.save();

    return usuario1;
}
const usuarioDesconectado = async  (uid ='') => {
    const usuario1 = await Usuario.findById(uid);
    usuario1.online = false;


    await usuario1.save();

    return usuario1;
}

const grabarMensaje = async ( payload ) =>{
    /*
    payload :{
        de:'',
        para:'',
        texto:''
    }
    */
    try {
        const mensaje = new Mensaje(payload);
        await mensaje.save();
        return true;
    } catch (error) {
        return false
    }
}

module.exports = {
    usuarioConectado,
    usuarioDesconectado,
    grabarMensaje,
}

