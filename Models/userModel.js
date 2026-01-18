
// create a schema using mongoose 
const {Schema,model} = require('mongoose')

const UserSchema = new Schema({
  name: {
    type: String,
    required: true,
    maxlength: 50
  },
  age:{
    type:Number,
    require:true,

  },
  weight:{
    type:Number,

  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const userModel = model('user',UserSchema)

module.exports = userModel