
const Bands = require('../models/bands');
const Band = require('../models/band');

const bands = new Bands();

console.log('init server');

//bands.addBand(new Band('Queen'));
//bands.addBand(new Band('Bon Jovi'));
//bands.addBand(new Band('Heroes del Silencio'));
//bands.addBand(new Band('Metalica'));

console.log(bands);


//Mensajes de Sockets
const {io} = require('../index');
const { comprobarJWT } = require('../helpers/jwt');
const { Socket } = require('socket.io');
const {usuarioConectado,usuarioDesconectado, grabarMensaje} = require('../controllers/socket');
io.on('connection', (client) => {
    console.log('Cliente conectado');

    // Verificando el JWT del cliente conectado
        //client.io.h
    console.log(client.handshake.headers['x-token']);
    const [valido, uid] = comprobarJWT(client.handshake.headers['x-token']);
    console.log(valido,uid);
    //Verificar autenticacion
    if(!valido){
       return client.disconnect();
    }
    //Cliente autenticado
     usuarioConectado(uid);

     //Ingresar un usuario a una sala en especifico
    client.join(uid);

    //Escuchar al cliente el mensaje-personal
    client.on('mensaje-personal',async (payload)=>{
        //console.log(payload);
        //TODO: Grabar mensaje
       await grabarMensaje(payload);
        io.to(payload.para).emit('mensaje-personal',payload);
    });

    console.log('Cliente autenticado');


    client.emit('active-bands',bands.getBands());
    client.on('disconnect', () => { 
        console.log('Cliente desconectado');
        io.emit('desconectar');
        usuarioDesconectado(uid);
    });
  
//     client.on('mensaje', (payload)=>{
//         console.log('Mensaje!!!',payload);
//         io.emit('mensaje',{admin:'Nuevo Mensaje'});
// });



// client.on('emitir-mensaje', (payload)=>{
//     // io.emit('nuevo-mensaje',payload); //Emite a todos los clientes
//     client.broadcast.emit('nuevo-mensaje',payload);//Emite a todos, menos al que lo emitio
//     console.log(payload);
//     //client.emit('nuevo-mensaje',payload);
// });
//     client.on('conectado-flutter',()=>{
//         console.log('Conectado desde flutter');
//         client.broadcast.emit('flutter','conectado desde flutter');
    
//     });
//     client.on('vote-band',(payload)=>{
//         //console.log(payload);
//         bands.voteBand(payload.id);
//         io.emit('active-bands',bands.getBands());
//     });

//     client.on('add-band',(payload)=>{
//         const newBand = new Band(payload.name);
//         bands.addBand(newBand);
//         io.emit('active-bands',bands.getBands());
//     });
//     client.on('delete-band',(payload)=>{
//         bands.deleteBand(payload.id);
//         io.emit('active-bands',bands.getBands());
//     });
    

});