require("dotenv").config();
const express=require ('express');
const mongoose=require('mongoose');
const cors=require('cors');
const session=require("express-session");
const {MongoStore}=require("connect-mongo");
const todoRoutes=require("./Router/TodoRouter");
const userRoutes=require("./Router/UserRouter");

const app=express();
app.set("trust proxy", 1);

app.use(cors({
    origin: ["http://localhost:5173",
        process.env.FRONTEND_URL],
        credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect(process.env.DB_PATH).then(()=> console.log("connected")).catch((err)=>console.log(err));

app.use(
    session({
        secret:process.env.SESSION_SECRET,
        resave:false,
        saveUninitialized:false,
        store: MongoStore.create({mongoUrl: process.env.DB_PATH,}),
        cookie:{maxAge: 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: true,
            sameSite:"none",
        },
    })
);
app.use(userRoutes);
app.use(todoRoutes);    

const PORT= process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", ()=>{
    console.log(`Server running at http://localhost:${PORT}`);
});