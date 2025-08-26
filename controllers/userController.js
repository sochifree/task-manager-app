const User        = require('../models/userModel')
const bcrypt      = require('bcrypt');
const jwt         = require('jsonwebtoken');
const Category    = require('../models/categoryModel')

const signUp = async(req, res)=>{
    const {username, email, password, role, ...other} = req.body;
try{
    const userExist = await User.findOne({email})    
    if(userExist){
            return res.status(400).json({message: 'user with this email already exist'})
        }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
        username, email, password:hashedPassword, role, ...other
    });

    const savedUser = await user.save()

    //create a default "General" category for the user
    const generalCategory = new Category({
        user: savedUser._id,
        categoryName: 'General'
    });
    const savedCategory = await generalCategory.save()

    savedUser.categories.push(savedCategory._id)
    await savedUser.save()

        console.log('User signed up successfully!')
        res.status(200).json({
            message: 'User details:',
                User:{
                    username:savedUser.username,
                    email: savedUser.email,
                    // password: savedUser.password,
                    userId: savedUser._id,
                    generalCategory: savedCategory.categoryName
                }
        });
    } catch(err){
        console.log(err);
        res.status(500).json({
            error:err
        })
    }
};

const login = async (req, res)=>{
    const {email, password} = req.body;
    try{
         const user = await User.findOne({email})

         if(!user){
            res.status(404).json({message: 'User not found'});
         }

         const validPassword = await bcrypt.compare(password, user.password)
        //  console.log('Password match:', validPassword);

         if(!validPassword) {
            return res.status(401).json({message:'Invalid credentials'})
         }

         const token = jwt.sign(
            {userId: user._id, role: user.role}, 
            process.env.SECRET_KEY, 
           // {expiresIn: '1d'}
           )
            
          console.log('Generated token:', token);

         return res.status(200).json({message:'login successful', token, userId:user._Id })

        } catch (error){
            console.log(error);
         res.status(500).json({message:'Internal error'})
    }
}

const updateUser = async(req, res)=>{
    const { userId, ... other } = req.body
    try {
        const updatedUser = await User.findByIdAndUpdate(
            userId, 
            {...other }, {new: true}
        )

        console.log(updatedUser)
        return res.send('User updated successfully')
    } catch (error) {
        res.send(error.message)
    }
}

const getAllUsers = async(req, res)=>{
    
    try {
        const user = await User.find().select("username role")

        console.log(user)
        return res.status(200).json(user)

    } catch (error) {
        console.log(error)
        res.status(500).json({message: error.message})
    }
}


const getUser = async(req, res)=>{
    const { userId } = req.params;

    try {
        const user = await User.findById(userId)
        .populate("categories", "categoryName")
        
        console.log(user)
        return res.status(200).json(user)

    } catch (error) {
        console.log(error)
        res.status(500).json({message: error.message})
    }
}


const deleteUser = async (req, res)=>{
    const { userId } = req.params

    try {
        const user = await User.findByIdAndDelete(userId)
        console.log("User deleted")

        return res.send('users has been deleted')

    } catch (error) {
        res.send(error.messasge)
    }
}

module.exports = {
    signUp,
    login,
    updateUser,
    getAllUsers,
    getUser,
    deleteUser
}