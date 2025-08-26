const mongoose   = require('mongoose');

const taskSchema = mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', required: true
    },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    taskTitle: {type:String, required: true},
    description: {type: String, required: true},
    deadline: { type: Date },
    isCompleted: { type: Boolean, default: false, index: true },
    completedAt: { type: Date }
},
    { timestamps: true}
);

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;
