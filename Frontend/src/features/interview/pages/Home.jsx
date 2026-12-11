import { useState , useRef} from 'react'
// import {useInterview} from '../hooks/useinterview'
import {useInterview} from '../hooks/useInterview'
import { Navigate, useNavigate } from 'react-router'

const Home = () => {

  const {loading,generateReport} = useInterview()

  const [jobDescription, setjobDescription] = useState("")
    const [SelfDescription, setSelfDescription] = useState("")
    const resumeInputRef = useRef()
    
    const navigate = useNavigate()
    const handleGenerateReport = async () => {
      const resumeFile =  resumeInputRef.current.files[ 0 ]
      // console.log(jobDescription, SelfDescription,resumeFile)
      const data = await generateReport({jobDescription, SelfDescription, resumeFile})
      navigate(`/interview/${data._id}`)
    }

    if(loading) {
      return (
        <main>
          <h1>Generating Interview Report...</h1>~
        </main>
      )}

  return (
      // <main className="" >
      //   <div className='left'>
      //     <textarea name="jobDescription" placeholder='Enter job Description here ....'></textarea>
      //   </div>
      //   <div className='right'>
      //     <div className="input-group">
      //       <label htmlFor="resume">Upload Resume</label>
      //       <input type="file" accept='.pdf' name='resume' />
      //     </div>
      //     <div className="input-group">
      //       <label htmlFor="selfDescription">Upload Resume</label>
      //       <textarea name="selfDescription" placeholder='Describe yourself in a few sentences ...'></textarea>
      //     </div>
      //     <button>Generate Interview Report</button>
      //   </div>
      // </main>
      <main className="min-h-screen bg-[#0b0d12] text-white px-5 py-12">
        <div className="max-w-6xl mx-auto">

          {/* Hero Section */}
          <section className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-2 mb-5 rounded-full border border-[#292d38] bg-[#151821] text-sm text-gray-400">
              AI Interview Assistant
            </span>

            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Prepare Smarter.
              <span className="text-violet-500"> Interview Better.</span>
            </h1>

            <p className="mt-5 text-gray-400 text-base md:text-lg leading-7">
              Upload your resume, describe yourself, and add the job description
              to generate a personalized interview report.
            </p>
          </section>


          {/* Main Form */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Job Description */}
            <div className="bg-[#12151c] border border-[#242834] rounded-2xl p-7 shadow-xl">

              <div className="flex items-start gap-4 mb-6">
                <span className="min-w-10 h-10 flex items-center justify-center rounded-xl bg-violet-950 text-violet-400 text-sm font-bold">
                  01
                </span>

                <div>
                  <h2 className="text-xl font-semibold">
                    Job Description
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Paste the job description you are applying for.
                  </p>
                </div>
              </div>

              <textarea
                onChange={(e) => {
                  setjobDescription(e.target.value)
                }}
                name="jobDescription"
                placeholder="Enter job description here..."
                className="

                  w-full
                  min-h-75
                  resize-none
                  rounded-xl
                  border border-[#292e3a]
                  bg-[#0c0f15]
                  p-4
                  text-sm
                  text-white
                  placeholder:text-gray-600
                  outline-none
                  focus:border-violet-500
                  focus:ring-2
                  focus:ring-violet-500/10
                  transition
                "
              />
            </div>


            {/* Profile Section */}
            <div className="bg-[#12151c] border border-[#242834] rounded-2xl p-7 shadow-xl">

              <div className="flex items-start gap-4 mb-6">
                <span className="min-w-10 h-10 flex items-center justify-center rounded-xl bg-violet-950 text-violet-400 text-sm font-bold">
                  02
                </span>

                <div>
                  <h2 className="text-xl font-semibold">
                    Your Profile
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Provide your resume and a short introduction.
                  </p>
                </div>
              </div>


              {/* Resume Upload */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Upload Resume
                </label>

                <label
                  htmlFor="resume"
                  className="
                    flex
                    items-center
                    gap-4
                    min-h-22.5
                    p-4
                    rounded-xl
                    border
                    border-dashed
                    border-gray-700
                    bg-[#0c0f15]
                    cursor-pointer
                    hover:border-violet-500
                    hover:bg-[#11101a]
                    transition
                  "
                >
                  <div className="w-11 h-11 rounded-xl bg-violet-950 text-violet-400 flex items-center justify-center text-xl">
                    ↑
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Upload your resume
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      PDF files only
                    </p>
                  </div>

                  <input
                  ref = {resumeInputRef} 
                    id="resume"
                    type="file"
                    accept=".pdf"
                    name="resume"
                    className="hidden"
                  />
                </label>
              </div>


              {/* Self Description */}
              <div className="mb-6">
                <label
                  htmlFor="selfDescription"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Tell us about yourself
                </label>

                <textarea
                onChange={(e) => {
                  setSelfDescription(e.target.value)
                }}
                  id="selfDescription"
                  name="selfDescription"
                  placeholder="Describe yourself in a few sentences..."
                  className="
                    w-full
                    min-h-32.5
                    resize-none
                    rounded-xl
                    border border-[#292e3a]
                    bg-[#0c0f15]
                    p-4
                    text-sm
                    text-white
                    placeholder:text-gray-600
                    outline-none
                    focus:border-violet-500
                    focus:ring-2
                    focus:ring-violet-500/10
                    transition
                  "
                />
              </div>


              {/* Generate Button */}
              <button

                onClick={handleGenerateReport}
                className="
                  w-full
                  flex
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  bg-violet-600
                  hover:bg-violet-700
                  active:scale-[0.99]
                  py-3.5
                  px-5
                  text-sm
                  font-semibold
                  text-white
                  transition
                  cursor-pointer
                "
              >
                Generate Interview Report
                <span className="text-lg">→</span>
              </button>

            </div>
          </section>


          {/* Footer */}
          <p className="text-center text-xs text-gray-600 mt-6">
            Your information is used only to generate your personalized report.
          </p>

        </div>
      </main>
  )
}

export default Home