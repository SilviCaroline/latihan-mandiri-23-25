import mongoose from 'mongoose';
export default mongoose.model('Mahasiswa',new mongoose.Schema({nama:{type:String,required:[true,'Nama wajib diisi'],trim:true},prodiId:{type:mongoose.Schema.Types.ObjectId,ref:"Prodi",default:null},nim:{type:String,required:true,unique:true,match:[/^\d{7}$/,'NIM harus 7 digit angka']}},{timestamps:true}));
