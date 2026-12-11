import {getAllInterviewReports, generateInterviewReport, getinterviewReportById} from "../services/interview.api"
import { useContext } from "react"  
import { InterviewContext } from "../interview.context"
// import { jobDescription, SelfDescription } from ""

export const useInterview = () => {
    const context = useContext(InterviewContext)
    if(!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }
    
    const {loading, setloading, report, setreport, reports, setreports} = context
    // console.log({loading, setloading, report, setreport, reports, setreports})

    const generateReport = async ({jobDescription, SelfDescription, resumeFile}) => {
        setloading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, SelfDescription, resumeFile })
            setreport(response.interviewReport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
        console.log("response from generateReport", response)
        return response.interviewReport
    }

    const getReportById = async (interviewId) => {
        setloading(true)
        let response = null
        try {
            response = await getinterviewReportById(interviewId)
            setreport(response.interviewReport)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
        return response.interviewReport
    }

    const getReports = async () => {
        setloading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setreports(response.interviewReports)
        } catch (err) {
            console.log(err)
        } finally {
            setloading(false)
        }
        return response.interviewReports
    }

    return {
        loading,
        report,
        reports,
        generateReport,
        getReportById,
        getReports
    }
}