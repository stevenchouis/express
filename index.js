// 引用 express
// const express = require('express');
// const mongoose = require("mongoose");
import express from 'express';
import mongoose from 'mongoose';

//引入該模組, 並Call config() 去讀.env , 轉成nodejs 環境變數
// const dotenv = require('dotenv')
// dotenv.config()
import dotenv from 'dotenv';
console.log(process.env);
dotenv.config();



const server = express();

///與資料庫連線
mongoose.connect("mongodb+srv://stevenchouis:itri800855@cluster0.34oxmr8.mongodb.net/");
const db = mongoose.connection;

///與資料庫連線發生錯誤時
db.on('err',err => console.log(err));

///與資料庫連線成功連線時
db.once('open' , () => console.log('connected to database'));


// 預設 port
const port = process.env.PORT || 3000
let users = [
    { id: 1, name: 'Jimmy Doe' },
    { id: 2, name: 'Jane Doe' }
];

server.get('/',(req, res) => {
    res.json({result: hello});
})

server.get('/users', (req, res) => {
    // __dirname 回傳被執行 js 檔所在資料夾的絕對路徑
    // res.sendFile(__dirname + '/index.html')
    res.json(users);
})
// 監聽 port
server.listen(port, () => console.log(`Listening on ${port}`))