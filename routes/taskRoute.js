const express     = require('express');
const { auth , verifyRole } = require('../middlewares/token')
const { 
    getAllTask, 
    createTask, 
    getTaskByCategory,
    getOneTask, 
    updateTask, 
    deleteTask, 
    completeTask
} = require("../controllers/taskController")

const router      = express.Router();

router.get('/getAllTask',  getAllTask );

router.post('/createTask', auth, verifyRole('admin'), createTask);

router.get('/getTask/:taskId', getOneTask);

router.get('/getTaskByCategory/:categoryId', auth, getTaskByCategory);

router.put('/completeTask/:taskId', verifyRole('client'), completeTask)

router.patch('/updateTask/:taskId', auth, verifyRole('admin'), updateTask );

router.delete('/deleteTask/:taskId', auth, verifyRole('admin'), deleteTask );

module.exports = router;