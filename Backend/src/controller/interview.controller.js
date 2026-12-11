const { jsonDescription } = require("zod-to-json-schema");
const pdfparse = require("pdf-parse")
const genrativeInterviewReport = require("../services/ai.service")
const interviewReportModel = require("../model/interviewReport.model")


async function generateInterviewReportController(req, res) {
    // const resumefile  = req.file,

    const resumeContent = await (new pdfparse.PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {selfDescription, jobDescription} = req.body

    const interviewReportAi = await genrativeInterviewReport({
        resume : resumeContent.text,
        selfDescription,
        jobDescription
    }) 
    
    // console.log(interviewReportAi)
    const interviewReport = await interviewReportModel.create({
        user : req.user.id,
        resume : resumeContent.text,
        selfDescription,
        jobDescription,
        ...interviewReportAi
    })

    res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport
    })


}

/*
* @description Controller to get interview report by interviewId.
*/

async function getInterviewReportByIdController(req, res) {
    const {interviewId} = req.params

    const interviewReport = await interviewReportModel.findOne({_id: interviewId, user: req.user.id})

    if(!interviewReport) {
        res.status(404).json({
            message :"Interview report not found"
        })
    }

    res.status(200).json({
        message: "Interview report featch successfully",
        interviewReport
    })
}

/*
@description Controller to get all interview reports of logged in user.
*/

async function getAllInterviewReportsController(req,res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */


module.exports = {generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController};