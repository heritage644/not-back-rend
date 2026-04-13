const express = require('express');
const env = require("dotenv").config()
const port = process.env.PORT || 5000
const cors = require("cors");
const connectDB = require("./config/dbconnection")

const errorHandler = require("./errorhandler/errhandler");
const app = express()
connectDB()
app.use(cors()); 
app.use(express.json())

app.use( 
    "/api/users",
    require("./routes/userRoutes"))

    app.use( 
    "/api/users",
    require("./routes/getnotesroutes"))

app.use( 
    "/api/users",
    require("./routes/getcontactroutes"))

app.use(errorHandler)
app.listen(port, () => {
console.log(`App is ruuning on ${port}` )
})