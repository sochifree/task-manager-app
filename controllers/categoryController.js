const Category = require('../models/categoryModel');
const User = require('../models/userModel')
const Task = require('../models/taskModel')

const createCategory = async (req, res)=>{
    const { categoryName } = req.body
    const  userId = req.user.userId
    try {
        const category = await new Category({
            user: userId,
            categoryName
        })

        const savedCategory = await category.save()
        await User.findByIdAndUpdate(
            userId, 
            {$push: { categories: savedCategory._id}}
        )
        
        return res.status(201).json(savedCategory)

    } catch (error) {
        console.log(error.messsage)
        res.status(500).json(error.message)
    }
}

const getCategory = async (req, res)=>{
    const { categoryId } = req.params;

    try {
        const category = await Category.findById( categoryId )
        .populate({
            path: 'tasks',
            select: 'taskTitle description deadline'
        })
        if(!category){
            return res.status(404).json({message:`${ categoryId} category not found`})
        }

        console.log(category)
        return res.status(200).json(category)

    } catch (error) {
         console.log(error.messsage)
        res.status(500).json(error.message)
    }
}

const updateCategory = async(req, res)=>{
    const { categoryId } = req.params

    try {
        const cateUpdate = await Category.findById(categoryId)

        if(!cateUpdate){ return res.status(404).json('Category not found')}

        const updatedCategory = await Category.findByIdAndUpdate(
            categoryId, 
             req.body, {new: true}
        )
        await updatedCategory.save()
        console.log(updatedCategory)

        return res.status(200).json({message: 'Category updated'})

    } catch (error) {
         console.log(error.messsage)
        res.status(500).json(error.message)
    }
}

const getAllCate = async(req, res)=>{

    try {
        const categories = await Category.find()
        .select("categoryName")

        if(!categories.length === 0) {
            return res.status(404).json('No categories found')
        }

        console.log('All Categories fetched')
        return res.status(200).json({ categories })

    } catch (error) {
        console.log(error.messsage)
        res.status(500).json(error.message)
    }
}

const deleteCate = async (req, res)=> {
    const { categoryId } = req.params

    try {
        await Category.findByIdAndDelete({categoryId})

        console.log('category deleted')
        return res.json('Category deleted')

    } catch (error) {
         console.log(error.messsage)
        res.status(500).json(error.message)
    }
}

module.exports = {
    createCategory,
    getCategory,
    updateCategory,
    deleteCate,
    getAllCate
}