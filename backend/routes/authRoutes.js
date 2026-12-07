import {Router} from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
const router=Router();
router.post('/register',async(req,res,next)=>{try{
 const {username,password}=req.body;
 if(typeof username!=='string'||!username.trim()||typeof password!=='string'||password.length<8) return res.status(400).json({message:'Username wajib diisi dan password minimal 8 karakter'});
 await User.create({username:username.trim(),password:await bcrypt.hash(password,10)});
 res.status(201).json({message:'Registrasi berhasil'});
}catch(e){next(e)}});
router.post('/login',async(req,res,next)=>{try{
 const {username,password}=req.body;
 if(typeof username!=='string'||typeof password!=='string') return res.status(400).json({message:'Username dan password wajib diisi'});
 const user=await User.findOne({username:username.trim()});
 if(!user||!await bcrypt.compare(password,user.password)) return res.status(401).json({message:'Username atau password salah'});
 res.json({token:jwt.sign({id:user.id,username:user.username},process.env.JWT_SECRET,{expiresIn:'1h'}),username:user.username});
}catch(e){next(e)}});
export default router;
