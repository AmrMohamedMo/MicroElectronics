// create server
// -------------

require( "dotenv" ).config();

// 1- req ex
const ex = require( "express" );

// --- req mongoose
const mongoose = require( "mongoose" );

// 2- call ex server
const App = ex();

const bcrypt = require( "bcrypt" );

const User = require( "./models/User" );

// DB Connection
async function dbConnection () {
  try {
    await mongoose.connect( process.env.DB_URL );
    console.log( "Connected to MongoDB" );
  } catch ( error ) {
    console.error( "Error connecting to MongoDB:", error );
  }
}
dbConnection();

// 3- create port
const port = process.env.PORT || 4000;

// to work with postman 
App.use( ex.json() );

App.post( "/register", async ( req, res ) => {
  try {
    // get data
    const { username, email, password, role } = req.body;
    // validation
    if ( !username || !email || !password )
      return res.status( 400 ).json( { msg: "invalid data" } );

    // check if this in db or not
    const exist = await User.findOne( { email } );
    if ( exist ) return res.status( 400 ).json( { msg: "Account Already Exist" } );

    const hashPass = await bcrypt.hash( password, 10 );

    // create new user
    const user = await User.create( {
      username,
      email,
      password: hashPass,
      role
    } );
    // respone
    res.status( 201 ).json( {
      msg: "done create user",
      data: user
    } );
  } catch ( err ) {
    console.log( err );
  }
} );



App.post( "/login", async ( req, res ) => {
  try {
    // get data
    const { email, password } = req.body;

    // 
    if ( !email || !password )
      return res.status( 400 ).json( { msg: "missing data" } );

    // check is email is exist
    const user = await User.findOne( { email } );
    if ( !user ) return res.status( 404 ).json( { msg: "your account nor found" } );

    // match pass
    const matchPass = await bcrypt.compare( password, user.password );
    if ( !matchPass ) return res.status( 400 ).json( { msg: "invalid password" } );

    res.status( 200 ).json( { msg: "Success Login" } );

  } catch ( err ) {
    console.log( err );
  }
} );

// 5- listen server
App.listen( port, () => {
  console.log( `http://localhost:${ port }` );
} );










