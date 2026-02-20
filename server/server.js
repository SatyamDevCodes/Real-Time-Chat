// const express = require('express');
import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoute from './routes/userRoute.js';
import messageRoute from './routes/messageRoute.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import {app, server} from './socket/socket.js';


dotenv.config();


// const app = express();
//middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

const corsOption = {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
};
app.use(cors(corsOption));

const PORT = process.env.PORT || 5000;

// routes
app.use("/api/user", userRoute);
app.use("/api/message", messageRoute);

// http://localhost:5000/api/user/register


server.listen(PORT, () => {
    console.log(`Server listen at port ${PORT}`);
    connectDB();
});