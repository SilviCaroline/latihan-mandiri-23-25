import mongoose from 'mongoose';
export default mongoose.model('Prodi',new mongoose.Schema({nama:{type:String,required:[true,'Nama wajib diisi'],trim:true},jenjang:{type:String,required:true,enum:{values:['D3','S1','S2'],message:'Jenjang harus D3, S1, atau S2'}}},{timestamps:true}));
