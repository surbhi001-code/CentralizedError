const express=require("express");
const router=express.Router();
const {getUsers,postUsers}=require('../controllers/userController');
router.get('/user/:id',getUsers);
router.post('/user',postUsers);
module.exports=router;