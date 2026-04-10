const express = require ("express")
const router = express.Router()
const {
    registerUser,
    loginUser
}=require("../controllers/usercontroller");

router.post("/register" , registerUser);
router.post("/logIn", loginUser)

module.exports = router;