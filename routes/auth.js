const express=require("express")
const router=express.Router()
const {createUser,checkUser}=require("../controller/auth.js")

router.post("/register",createUser)
router.post("/login",checkUser)

module.exports=router