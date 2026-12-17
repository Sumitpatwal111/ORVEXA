import  express from 'express';


import { protect } from '../Middleware/auth.js';
import { Admin } from '../Middleware/Admin.js';
 import { getAllUsers } from '../Controllers/user.js';
import {
	createProduct,
	deleteProduct,
	getProductById,
	getProducts,
	updateProduct,
} from '../Controllers/Product.js';
import multer from 'multer';
const upload =multer({ dest: 'uploads/' }); // Configure multer to store uploaded files in the 'uploads' directory
const router = express.Router();

//all products
router.route('/').get(getProducts).post(protect, Admin, upload.single('image'), createProduct);
//single product
router.route('/:id').get(getProductById).put(protect, Admin, upload.single('image'), updateProduct).delete(protect, Admin, deleteProduct);

router.get('/getUsers', protect, Admin, getAllUsers);



export default router;
