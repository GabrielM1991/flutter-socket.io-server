const {Schema, model}= require('mongoose');


const UsuarioSchema = new Schema({
    nombre:{
        type: String,
        require:true,
    },
    email:{
        type: String,
        require:true,
        unique:true
    },
    password:{
        type: String,
        require:true,
    },
    online:{
        type: Boolean,
        default:false,   
 }
});
UsuarioSchema.method('toJSON', function(){
    const {
        __v,_id,password,...object
    } = this.toObject();
    object.usuarioid = _id;
    return object;
});
module.exports = model('Usuario',UsuarioSchema);