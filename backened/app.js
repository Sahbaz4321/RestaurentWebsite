import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {dbConnection} from './database/dbConnection.js';
import { errorMiddleWare } from './error/error.js';
import reservationRouter from './route/reservationRoute.js';

const app=express();
dotenv.config({path:'./config/config.env'});

app.use(cors({
    origin:[process.env.FRONTENED_URL],
    methods:['POST'],
    credentials:true
}))

app.use(express.json());
app.use(express.urlencoded({extended:true}));

dbConnection();
app.use(errorMiddleWare)

app.use('/api/v1/reservation',reservationRouter);

export default app;