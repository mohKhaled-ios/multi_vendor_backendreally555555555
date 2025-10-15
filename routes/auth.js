const express = require('express');
const authRouter=express.Router();
const User = require('../models/user.js');
const bcrypt=require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'mySecretKey'; 
authRouter.post('/signup',async(req,res)=>{
    try {
        const {fullname,email,password}=req.body;
   const existingEmail=    await User.findOne({email});
   if (existingEmail) {
    return res.status(400).json({
        msg:'user with same email already exist'
    });
   }else{
    const salt=await bcrypt.genSalt(10);
    const hashedpassword=await bcrypt.hash(password,salt);
   var user= new User({fullname,email,password:hashedpassword});
  user= await user.save();
  res.json({user});
   }

    } catch (e) {
        res.status(500).json({ error: e.message});
    }
});


// ✅ API لعرض جميع المستخدمين
authRouter.get('/all', async (req, res) => {
  try {
    // هنستبعد الباسورد علشان الأمان
    const users = await User.find().select('-password');
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ msg: 'Server error', error: error.message });
  }
});
///signin
authRouter.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    // التحقق من وجود المستخدم
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Email is not registered' });
    }

    // مقارنة كلمات المرور
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid password' });
    }
   else{
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    const{password,...userwithoutpassword}=user._doc;

    // لو البيانات صحيحة
    res.status(200).json({
       token,
      ...userwithoutpassword
    });
   }

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = authRouter; 