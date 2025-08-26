const mongoose   = require('mongoose');

const userSchema = mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId},
    username: {type:String, required: true},
    role: {type: String, enum:['admin', 'client'], required: true},
    email: {type: String, required: true},
    //password:{type: String, required: true},
    categories: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category'
        }]
},
    {timestamps: true}
);

const User = mongoose.model('User', userSchema);

module.exports = User;