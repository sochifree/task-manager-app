const express = require('express')
const { auth, verifyRole } = require('../middlewares/token')

const { createCategory, getCategory, updateCategory, getAllCate, deleteCate } = require('../controllers/categoryController')

const router = express.Router()

router.post('/create', auth, verifyRole('Admin'), createCategory)
router.get('/getcategory/:categoryId', getCategory)
router.patch('/updatecategory',auth, verifyRole('Admin'), updateCategory)
router.get('/getallcategory', getAllCate)
router.delete('/:categoryId', verifyRole('Admin'), deleteCate)


module.exports = router