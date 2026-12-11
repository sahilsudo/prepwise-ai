require("dotenv").config();
const app = require('./src/app');
const ConnectedtoDB = require('./src/config/database');
const {Resume, SelfDescription, jobDescription} = require('./src/services/tempdata');
// const genrativeInterviewReport = require('./src/services/ai.service');


ConnectedtoDB();
// genrativeInterviewReport({Resume, SelfDescription, jobDescription})

app.listen(process.env.PORT , () => {
    console.log("Server is running on port 3000");
})


