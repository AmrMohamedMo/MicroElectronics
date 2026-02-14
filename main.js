// create server
// -------------

require( "dotenv" ).config();

// 1- req ex
const ex = require( "express" );

// --- req mongoose
const mongoose = require( "mongoose" );

// 2- call ex server
const App = ex();


const User = require("./models/User")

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
    const { username, email, passowrd, role } = req.body;
    // validation
    if ( !username || !email || !passowrd )
      return res.status( 400 ).json( { msg: "invalid data" } );
    
    
    // create new user

    // respone
  } catch {
    
  }
})


// 5- listen server
App.listen( port, () => {
  console.log( `http://localhost:${ port }` );
} );



