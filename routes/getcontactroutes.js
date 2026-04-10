const express = require('express');
const asyncHandler = require("express-async-handler")
const router = express.Router()
const {userValidateToken} = require("../errorhandler/usermiddleware")
const { getDashboardUser }= require("../controllers/appcontroller/getusercontroller")

router.get("/me",userValidateToken, getDashboardUser)
module.exports = router