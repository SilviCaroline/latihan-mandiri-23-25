import {Router} from 'express';
import {getAll,getById,create,update,remove} from '../controllers/mahasiswaController.js';
import verifyToken from '../middleware/verifyToken.js';
const router=Router();
router.get('/',getAll); router.get('/:id',getById); router.post('/',verifyToken,create); router.put('/:id',verifyToken,update); router.delete('/:id',verifyToken,remove);
export default router;
