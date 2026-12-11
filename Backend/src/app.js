const express = require('express');
const authrouter = require('./routes/auth.routes');
const interviewrouter = require('./routes/interview.routes')
const cookieParser = require('cookie-parser')
const cors = require('cors')

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use("/api/auth", authrouter);
app.use("/api/interview", interviewrouter);

module.exports = app;