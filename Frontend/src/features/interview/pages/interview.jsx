import { useState } from "react";
import { useInterview } from "../hooks/useInterview";

// const report = {
//   matchScore: 78,

//   technicalQuestions: [
//     {
//       question:
//         "Explain how JWT authentication works in a Node.js application.",
//       intention:
//         "To evaluate the candidate's understanding of authentication and their practical backend experience.",
//       answer:
//         "Explain the login flow: validate credentials, compare the hashed password using bcrypt, generate a JWT containing relevant user information, send it to the client, and verify the token on protected routes. Mention how cookies or authorization headers can be used to send the token securely.",
//     },
//     {
//       question: "What is the difference between SQL and NoSQL databases?",
//       intention:
//         "To check the candidate's understanding of database concepts and their experience with MongoDB.",
//       answer:
//         "Explain that SQL databases use structured tables and predefined schemas, while NoSQL databases such as MongoDB use flexible document-based structures. Mention that MongoDB stores data as BSON documents and explain when a document database can be useful.",
//     },
//     {
//       question:
//         "Explain the difference between authentication and authorization.",
//       intention: "To test fundamental security concepts.",
//       answer:
//         "Authentication verifies who the user is, while authorization determines what the authenticated user is allowed to access. Give an example using an employee management application where login authenticates the user and role-based access determines whether the user can access an admin dashboard.",
//     },
//     {
//       question: "What is the purpose of middleware in Express.js?",
//       intention:
//         "To evaluate the candidate's understanding of Express.js architecture.",
//       answer:
//         "Explain that middleware functions execute during the request-response cycle. They can be used for authentication, validation, logging, error handling and modifying request or response objects. Give an example of authentication middleware that verifies a JWT before allowing access to a protected route.",
//     },
//     {
//       question: "What is the time complexity of binary search?",
//       intention:
//         "To evaluate the candidate's basic Data Structures and Algorithms knowledge.",
//       answer:
//         "Binary search works on a sorted collection and repeatedly divides the search space in half. Its time complexity is O(log n), while its iterative space complexity is O(1).",
//     },
//   ],

//   behavioralQuestions: [
//     {
//       question: "Tell me about yourself.",
//       intention:
//         "To understand the candidate's background, communication ability and career goals.",
//       answer:
//         "Give a concise introduction covering your BCA education, software development skills, relevant projects, backend or MERN experience, and your goal of starting a software engineering career.",
//     },
//     {
//       question: "Tell me about a project you have worked on.",
//       intention:
//         "To determine whether the candidate has practical development experience.",
//       answer:
//         "Explain one project from problem to implementation. Describe the technologies used, your personal contribution, important technical decisions, challenges you faced and how you solved them.",
//     },
//     {
//       question: "Describe a difficult technical problem you faced.",
//       intention:
//         "To evaluate problem-solving ability and how the candidate handles technical difficulties.",
//       answer:
//         "Use a specific project example. Explain the problem, how you investigated it, the possible solutions you considered, the solution you implemented and the final result.",
//     },
//     {
//       question: "Why do you want to work as a software engineer?",
//       intention:
//         "To understand the candidate's motivation and career direction.",
//       answer:
//         "Connect your interest in programming and software development with your projects and learning experience. Explain that you want to apply your existing skills while developing stronger engineering and problem-solving abilities.",
//     },
//   ],

//   skillGaps: [
//     {
//       skill: "Data Structures and Algorithms",
//       severity: "medium",
//     },
//     {
//       skill: "SQL",
//       severity: "medium",
//     },
//     {
//       skill: "Object-Oriented Programming",
//       severity: "low",
//     },
//     {
//       skill: "System Design",
//       severity: "low",
//     },
//   ],

//   preparationPlan: [
//     {
//       day: 1,
//       focus: "Data Structures and Algorithms",
//       tasks: [
//         "Review arrays, strings and hash maps",
//         "Solve 5 easy DSA problems",
//         "Review time and space complexity",
//       ],
//     },
//     {
//       day: 2,
//       focus: "JavaScript",
//       tasks: [
//         "Review variables, functions and scope",
//         "Review promises and async/await",
//         "Practice JavaScript interview questions",
//       ],
//     },
//     {
//       day: 3,
//       focus: "Backend Development",
//       tasks: [
//         "Review Express.js routing and middleware",
//         "Review REST API principles",
//         "Review JWT authentication",
//       ],
//     },
//     {
//       day: 4,
//       focus: "Databases",
//       tasks: [
//         "Review MongoDB CRUD operations",
//         "Review Mongoose schemas and models",
//         "Learn basic SQL queries",
//       ],
//     },
//     {
//       day: 5,
//       focus: "Projects",
//       tasks: [
//         "Review the Authentication System Backend project",
//         "Review the Employee Management System project",
//         "Prepare explanations for technical decisions and challenges",
//       ],
//     },
//     {
//       day: 6,
//       focus: "Behavioral Interview",
//       tasks: [
//         "Prepare a 60-second self introduction",
//         "Prepare project explanations",
//         "Practice common behavioral questions",
//       ],
//     },
//     {
//       day: 7,
//       focus: "Mock Interview",
//       tasks: [
//         "Complete one technical mock interview",
//         "Complete one behavioral mock interview",
//         "Review weak areas and revise important concepts",
//       ],
//     },
//   ],

//   title: "Entry-Level Software Engineer",
// };

function Interview() {
  const [activeSection, setActiveSection] = useState("technical");
  const { report } = useInterview();
  console.log(report)


  const sections = [
    {
      id: "technical",
      label: "Technical Questions",
      count: report.technicalQuestions.length,
    },
    {
      id: "behavioral",
      label: "Behavioral Questions",
      count: report.behavioralQuestions.length,
    },
    {
      id: "roadmap",
      label: "Road Map",
      count: report.preparationPlan.length,
    },
  ];

  return (
    <main className="min-h-screen bg-[#0b0b0d] text-white">
      {/* Top Header */}
      <header className="h-16 border-b border-white/10 px-6 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Interview Report</h1>
          <p className="text-xs text-gray-500">{report.title}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500">Match Score</span>

          <div className="flex items-center justify-center w-11 h-11 rounded-full border border-violet-500/40 bg-violet-500/10">
            <span className="text-sm font-bold text-violet-400">
              {report.matchScore}%
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[180px_minmax(0,1fr)_240px] min-h-[calc(100vh-64px)]">

        {/* ================= LEFT SIDEBAR ================= */}
        <aside className="border-r border-white/10 p-5 hidden lg:block">
          <div className="sticky top-5">
            <p className="text-[10px] uppercase tracking-widest text-gray-600 mb-4">
              Interview
            </p>

            <nav className="space-y-1">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs transition flex items-center justify-between ${
                    activeSection === section.id
                      ? "bg-violet-500/10 text-violet-400 border border-violet-500/20"
                      : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                  }`}
                >
                  <span>{section.label}</span>

                  <span className="text-[10px] text-gray-600">
                    {section.count}
                  </span>
                </button>
              ))}
            </nav>

            {/* Match Score */}
            <div className="mt-8 p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <p className="text-xs text-gray-500 mb-2">
                Resume Match
              </p>

              <div className="text-3xl font-bold">
                {report.matchScore}
                <span className="text-sm text-gray-600">%</span>
              </div>

              <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-violet-500 rounded-full"
                  style={{ width: `${report.matchScore}%` }}
                />
              </div>
            </div>
          </div>
        </aside>

        {/* ================= CENTER CONTENT ================= */}
        <section className="p-5 md:p-8 lg:p-10 overflow-y-auto">

          {/* Mobile Navigation */}
          <div className="lg:hidden flex gap-2 overflow-x-auto mb-6 pb-1">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`whitespace-nowrap px-3 py-2 rounded-lg text-xs ${
                  activeSection === section.id
                    ? "bg-violet-500 text-white"
                    : "bg-white/5 text-gray-400"
                }`}
              >
                {section.label}
              </button>
            ))}
          </div>

          {/* TECHNICAL */}
          {activeSection === "technical" && (
            <div>
              <div className="mb-8">
                <p className="text-xs text-violet-400 uppercase tracking-widest mb-2">
                  Technical Assessment
                </p>

                <h2 className="text-2xl md:text-3xl font-semibold">
                  Technical Questions
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Questions generated according to your resume and target
                  role.
                </p>
              </div>

              <div className="space-y-5">
                {report.technicalQuestions.map((item, index) => (
                  <QuestionCard
                    key={index}
                    index={index + 1}
                    item={item}
                  />
                ))}
              </div>
            </div>
          )}

          {/* BEHAVIORAL */}
          {activeSection === "behavioral" && (
            <div>
              <div className="mb-8">
                <p className="text-xs text-violet-400 uppercase tracking-widest mb-2">
                  Behavioral Assessment
                </p>

                <h2 className="text-2xl md:text-3xl font-semibold">
                  Behavioral Questions
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Questions focused on communication, experience and
                  career goals.
                </p>
              </div>

              <div className="space-y-5">
                {report.behavioralQuestions.map((item, index) => (
                  <QuestionCard
                    key={index}
                    index={index + 1}
                    item={item}
                  />
                ))}
              </div>
            </div>
          )}

          {/* ROADMAP */}
          {activeSection === "roadmap" && (
            <div>
              <div className="mb-8">
                <p className="text-xs text-violet-400 uppercase tracking-widest mb-2">
                  Preparation
                </p>

                <h2 className="text-2xl md:text-3xl font-semibold">
                  7 Day Preparation Roadmap
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Follow this plan to improve the areas identified in your
                  report.
                </p>
              </div>

              <div className="space-y-4">
                {report.preparationPlan.map((day) => (
                  <div
                    key={day.day}
                    className="border border-white/10 bg-white/[0.02] rounded-xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-9 h-9 shrink-0 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center text-sm font-semibold">
                        {day.day}
                      </div>

                      <div className="flex-1">
                        <h3 className="font-medium">
                          Day {day.day} — {day.focus}
                        </h3>

                        <ul className="mt-3 space-y-2">
                          {day.tasks.map((task, index) => (
                            <li
                              key={index}
                              className="flex gap-2 text-sm text-gray-500"
                            >
                              <span className="text-violet-500">•</span>
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ================= RIGHT SIDEBAR ================= */}
        <aside className="border-l border-white/10 p-5">
          <div className="sticky top-5">

            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-medium">
                Skill Gaps
              </h2>

              <span className="text-xs text-gray-600">
                {report.skillGaps.length}
              </span>
            </div>

            <div className="space-y-2">
              {report.skillGaps.map((gap, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2.5"
                >
                  <span className="text-xs text-gray-400">
                    {gap.skill}
                  </span>

                  <SeverityBadge severity={gap.severity} />
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-widest text-gray-600 mb-3">
                Report Summary
              </p>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-500">
                    Match Score
                  </span>

                  <span className="text-sm font-semibold text-violet-400">
                    {report.matchScore}%
                  </span>
                </div>

                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-violet-500 rounded-full"
                    style={{ width: `${report.matchScore}%` }}
                  />
                </div>

                <p className="text-xs text-gray-600 mt-4 leading-5">
                  Focus on the identified skill gaps before your
                  interview.
                </p>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </main>
  );
}


/* ================= QUESTION CARD ================= */

function QuestionCard({ item, index }) {
  return (
    <article className="rounded-xl border border-white/10 bg-white/[0.02] p-5 md:p-6">

      <div className="flex gap-4">
        <span className="shrink-0 text-xs text-gray-600 font-mono pt-1">
          {String(index).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <h3 className="text-base md:text-lg font-medium leading-7">
            {item.question}
          </h3>

          <div className="mt-5">
            <p className="text-[10px] uppercase tracking-widest text-violet-400 mb-2">
              Interviewer Intention
            </p>

            <p className="text-sm text-gray-500 leading-6">
              {item.intention}
            </p>
          </div>

          <div className="mt-5 p-4 rounded-lg bg-black/20 border border-white/5">
            <p className="text-[10px] uppercase tracking-widest text-gray-600 mb-2">
              Suggested Answer
            </p>

            <p className="text-sm text-gray-400 leading-6">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}


/* ================= SEVERITY BADGE ================= */

function SeverityBadge({ severity }) {
  const styles = {
    low: "bg-green-500/10 text-green-400 border-green-500/20",
    medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    high: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <span
      className={`shrink-0 px-2 py-1 rounded-md border text-[10px] capitalize ${
        styles[severity] || styles.medium
      }`}
    >
      {severity}
    </span>
  );
}

export default Interview;