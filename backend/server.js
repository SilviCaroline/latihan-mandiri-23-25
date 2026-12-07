import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import mahasiswaRoutes from './routes/mahasiswaRoutes.js';
import prodiRoutes from './routes/prodiRoutes.js';
const app = express();
app.use(cors()); app.use(express.json());
app.use('/auth',authRoutes); app.use('/mahasiswa',mahasiswaRoutes); app.use('/prodi',prodiRoutes);
app.use((req,res)=>res.status(404).json({message:'Endpoint tidak ditemukan'}));
app.use((err,req,res,next)=>{
 const status=err.code===11000?400:['ValidationError','CastError'].includes(err.name)?400:err.status||500;
 res.status(status).json({message:err.code===11000?'Data unik sudah dipakai (NIM atau username)':status===500?'Terjadi kesalahan server':err.message});
});
if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) throw new Error('Isi konfigurasi .env terlebih dahulu');
await mongoose.connect(process.env.MONGODB_URI);
app.listen(process.env.PORT||3000,()=>console.log('Backend mandiri berjalan'));
