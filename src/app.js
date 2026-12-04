import express from 'express';

export  const app = express();


app.get("/health", async (req, res, next) => {
    res.status(200).json({ status: "Server is running" });  });