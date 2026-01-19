// // require('./modules/path')
// require("./modules/fs")
// const { Person } = require("./person.js");
// const person = new Person("Carlin")
// require("./modules/http")
const dotenv = require("dotenv");
require("./modules/server")



const connectToDatabase = require("./src/database/connect");

dotenv.config();
connectToDatabase();