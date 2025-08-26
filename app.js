const express      = require ('express');
const cookieParser = require('cookie-parser')
const mongoose     = require('mongoose')
require ('dotenv').config()

const userRoute    = require('./routes/userRoute');
const taskRoute    = require('./routes/taskRoute');
const categoryRoute    = require('./routes/categoryRoute');

const app          = express();
const port         = process.env.PORT || 4000;
const db           = process.env.MONGODB_URI

mongoose.connect(db)
    .then(()=> console.log('connected to database'))
    .catch((error)=> console.log(error))

app.use(express.json());
app.use(cookieParser())

app.use('/user', userRoute)
app.use('/task', taskRoute)
app.use('/category', categoryRoute)


app.get('/', (req, res)=>{
    res.status(200).json({message:'running'})
});

app.listen(port, ()=> {
    console.log(`server running on http://localhost:${port}`)
})