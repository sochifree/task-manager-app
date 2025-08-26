const express     = require('express');
const { auth, verifyRole } = require('../middlewares/token')

const { 
    signUp, 
    login, 
    updateUser, 
    getAllUsers, 
    getUser, 
    deleteUser 
} = require("../controllers/userController")

const router      = express.Router();

router.post('/signup', signUp )
router.post('/login', login )
router.patch('/updateuser', auth, updateUser )
router.get('/getalluser',auth, verifyRole('Admin'), getAllUsers )
router.get('/getuser/:userId', auth, getUser )
router.post('/deleteuser/:userId', verifyRole('Admin'), deleteUser )

module.exports = router;