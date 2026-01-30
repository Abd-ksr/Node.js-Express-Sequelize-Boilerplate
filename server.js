
const config = require('./config/envConfig');
const authRouter = require('./src/routes/authRoutes');
const userRouter = require('./src/routes/userRoutes');
const errorMiddleware = require('./src/middlewares/errorMiddleware');

const express = require("express");
const app = express();

//Middleware
app.use(express.static('public'));
app.use(express.json());

/*
Setup for EJS View Engine
app.set('view engine','ejs');
app.get('/',(req, res)=>{
    res.render('index', { project: "Express"})
});*/

//Routes
app.use('/auth', authRouter);
app.use('/users', userRouter);

//Global Error handles
app.use(errorMiddleware);

// Start the server
const PORT = config.app.port || 5000;
app.listen(PORT, ()=> {
    console.log(`Server running on PORT ${PORT}`);
});
