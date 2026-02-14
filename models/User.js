const mongoose = require( "mongoose" );
const userSchema = new mongoose.Schema( {
  username: {
    type: String,
    required: false,
    trim: true
  },
  email: {
    type: String,
    required: false,
    unique: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: [ "admine", "user" ],
    default: "user"
  }
}, { timestamps: true } );

const User = mongoose.model( "User", userSchema );

module.exports = User;