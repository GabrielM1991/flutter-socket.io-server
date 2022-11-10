const mongoose = require('mongoose');


//Funcion para realizar la conexion a la BDD

const dbConnection = async()=>{
    try{
       await mongoose.connect(process.env.DB_CNN,{
            
        });
        console.log('DB Online');
    }
    catch(error){
        console.log(error);
        throw new Error('Error en la base de datos');
    }
}
module.exports = {
    dbConnection
}