const express = require('express');
const userRouter = require('./routes/user');
const { connectMongoDb } = require('./connection');

const app = express();
const PORT = 8000;



app.use(express.urlencoded({ extended: false }));


//Connection
connectMongoDb("mongodb://127.0.0.1:27017/youtube-app-2").then(() => console.log("MongoDb Connected!!"));

//Routes
app.use('/api/users', userRouter);
app.listen(PORT, () => console.log(`Server started at port ${PORT}`))



