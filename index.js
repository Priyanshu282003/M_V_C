const express = require('express');
// const users = require('./MOCK_DATA.json');
const fs=require("fs");
const userRouter=require("./route/user")


const app = express();
const port = 8000;

mongoose.connect('mongodb://127.0.0.1:27017/brynox')
.then(()=>console.log("MongoDB connected"))
.catch((err)=>console.log("Mongodberror", err))


// Middleware to parse JSON body
app.use(express.json());
app.use(express.urlencoded({extended: false}));
// app.use((req, res, next)=>{
//     console.log("This is middleware1")
//     next();
// })

// GET all users

app.use("/user", userRouter);
app.listen(port, () => console.log(`Server started on port ${port}`));
