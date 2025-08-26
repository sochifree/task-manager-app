const Task  = require('../models/taskModel');
const User  = require('../models/userModel');
const Category = require('../models/categoryModel')


const createTask = async(req, res)=>{
    const {taskTitle, description, categoryId, deadline} = req.body;
    const  userId  = req.user.userId

   try{

    let category;

    if(categoryId){
        category = await Category.findOne({_id: categoryId, user: userId});

        if(!category) {
            return res.status(404).json({message: 'Category not found'})
        }
    } else {
        category = await Category.findOne({ user: userId, name: "General"})
    }

    const task = await new Task({
        user: userId,
        category: category._id,
        taskTitle,
        description,
        deadline: deadline ? new Date(deadline): null
        
    });

    const savedTask = await task.save()

    category.tasks.push(savedTask._id)
    await category.save()
    
     console.log('Task is Recorded')
     res.status(201).json(savedTask)
     
   } catch (error){
    console.error(error);
    return res.status(500).json({message: error.message || 'Internal Error'})
   }
    
}

const getAllTask = async(req, res)=>{

    try{
        const tasks = await Task.find()
        .select('taskId taskTitle');

        if(!tasks) {
            return res.status(404).json({message: 'No Task found'})
        }

        console.log('All Tasks fetched')
        return res.status(200).json({message:"All Tasks", count: tasks.length, tasks})
        
    } catch (error){
        res.status(500).json({message: error.message || "Internal Error"})
    }
}

const getOneTask = async(req, res)=>{
    const {taskId } = req.params;
try{
    const task = await Task.findById(taskId)
    .select('taskTitle description')

    if(!task){
        return res.status(404).json({message: 'No Task found'})
    }

        console.log("Task is Fetched")
     return res.status(200).json({message:'Task', task});

    } catch (err){
        return res.status(500).json({message:err.message || 'Internal Error'})
    }
}

const getTaskByCategory = async (req, res)=>{
   // const userId  = req.user.userId
    const { categoryId } = req.params

    try {
        const category = await Category.findById(categoryId)
        .select("tasks")

        if(!category) {

            console.log("category not found")
            res.status(404).json({ message: "category not found" })
        }
            console.log(category)
            return res.status(200).json({ 
                tasks:{
                task: category.tasks
    }
})

    } catch (error) {
        return res.status(500).json({message:err.message || 'Internal Error'})
    }
}

const updateTask = async(req, res)=>{
    const {taskId } = req.params;
try{
    const task = await Task.findById(taskId)

    if(!task){
        return res.status(404).json({message: 'No task found'})
    }
    
    const updateTask = await Task.findByIdAndUpdate(taskId, req.body, {new: true});

    const updatedTask = await updateTask.save()
        
        console.log('updated Task:', updateTask)
        res.status(200).json({message: 'Updated Task:', updatedTask})

    } catch(error) {
         return res.status(500).json({message:error.message || 'Internal Error'})
        }
}

const deleteTask = async(req, res)=>{
    const {taskId} = req.params;
    try{
        const task = await Task.findById({taskId});
        if(!task) {
            return res.status(404).json({message:'No task found'})
        }

        await Task.deleteOne({taskId}); //delete the task

        console.log('Task deleted successfully!')
        return res.status(200).json({message: 'Task is Deleted'})
        
    } catch (err){
       return  res.status(500).json({message: err.message || "Internal Error" })
    }
}

const completeTask = async (req, res)=>{
    const { complete } = req.body;
    const { taskId } = req.params;
try {
    
    const task = await Task.findById(taskId)
    if(!task){
        return res.status(400).json("Task not found")
    }
    
        //update the completion status
    task.isCompleted = Boolean(complete);
    task.completedAt = task.isCompleted ? new Date : null

    await task.save()
     console.log(task)
    res.status(201).json(task)

    } catch (error) {
        return  res.status(500).json({message: err.message || "Internal Error" })
    }
}

module.exports = {
    getAllTask,
    createTask,
    getTaskByCategory,
    getOneTask,
    updateTask,
    deleteTask,
    completeTask
}