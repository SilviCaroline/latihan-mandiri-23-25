import jwt from 'jsonwebtoken';
export default function verifyToken(req,res,next){
 const match=(req.headers.authorization||'').match(/^Bearer (.+)$/i);
 if(!match) return res.status(401).json({message:'Token diperlukan. Silakan login.'});
 try {req.user=jwt.verify(match[1],process.env.JWT_SECRET); next();} catch {res.status(401).json({message:'Token tidak valid atau kedaluwarsa'});}
}
