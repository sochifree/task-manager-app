const mongoose = require('mongoose')

const categorySchema = mongoose.Schema({
    categoryId: { type: mongoose.Schema.Types.ObjectId},
    user:{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    categoryName: { type: String, required: true},
    tasks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Task'}]
},
    {timestamps: true}
)


const Category = mongoose.model('Category', categorySchema)

module.exports = Category