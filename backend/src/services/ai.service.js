
/*

const {GoogleGenAI}= require("@google/genai")
//const { response } = require("../app")
const {z}=require("zod")
const {zodToJsonSchema}=require("zod-to-json-schema")

const ai= new GoogleGenAI({
    apiKey:process.env.GOOGLE_GENAI_API_KEY
})


async function invokeGeminiAi(){
    const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
       // model: "",
        contents: "Hello gemini ! Explain what is Interview ?"
    })
    console.log(process.env.GOOGLE_GENAI_API_KEY?.slice(0, 10));
    console.log(response.text)

}
  

// this schema is different that the one we create for database this one is for ai

const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
    title: z.string().describe("The title of the job for which the interview report is generated"),
})


async function generateInterviewReport({resume,selfDescription,jobDescription}){
    
    const prompt = ` Generate an interview report for a candidate with the following details:
                         Resume: ${resume}
                         Self Description: ${selfDescription}
                        Job Description: ${jobDescription} `



// const prompt = `
// You are an expert technical interviewer.

// Analyze the candidate.

// Resume:
// ${resume}

// Self Description:
// ${selfDescription}

// Job Description:
// ${jobDescription}

// Return ONLY JSON.

// The JSON MUST match the supplied schema exactly.

// Do NOT include:
// - candidateName
// - evaluationSummary
// - recommendation
// - skillsMatch
// - interviewNotes

// Generate:
// - matchScore
// - title
// - technicalQuestions
// - behavioralQuestions
// - skillGaps
// - preparationPlan
// `;




    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
           // responseSchema: interviewReportSchema,
           responseSchema: zodToJsonSchema(interviewReportSchema),
           
            
        }
    })

    console.log(response.text)

    //return JSON.parse(response.text)
}

module.exports=generateInterviewReport
*/



const { GoogleGenAI, Type } = require("@google/genai");
const puppeteer=require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
});

const interviewReportSchema = {
    type: Type.OBJECT,
    properties: {
        title: {
            type: Type.STRING,
            description: "The title of the job for which interview report is generated ."
        },

        matchScore: {
            type: Type.NUMBER,
            description: "A score between 0 and 100."
        },

        technicalQuestions: {
            type: Type.ARRAY,
            description: "Technical interview questions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING
                    },
                    intention: {
                        type: Type.STRING
                    },
                    answer: {
                        type: Type.STRING
                    }
                },
                required: [
                    "question",
                    "intention",
                    "answer"
                ]
            }
        },

        behavioralQuestions: {
            type: Type.ARRAY,
            description: "Behavioral interview questions.",
            items: {
                type: Type.OBJECT,
                properties: {
                    question: {
                        type: Type.STRING
                    },
                    intention: {
                        type: Type.STRING
                    },
                    answer: {
                        type: Type.STRING
                    }
                },
                required: [
                    "question",
                    "intention",
                    "answer"
                ]
            }
        },

        skillGaps: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    skill: {
                        type: Type.STRING
                    },
                    severity: {
                        type: Type.STRING,
                        enum: ["low", "medium", "high"]
                    }
                },
                required: [
                    "skill",
                    "severity"
                ]
            }
        },

        preparationPlan: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    day: {
                        type: Type.NUMBER
                    },
                    focus: {
                        type: Type.STRING
                    },
                    tasks: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    }
                },
                required: [
                    "day",
                    "focus",
                    "tasks"
                ]
            }
        }
    },

    required: [
        "title",
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlan"
    ]  
};

async function generateInterviewReport({
    resume,
    selfDescription,
    jobDescription,
}) {

    const prompt = `
You are an expert technical interviewer.

Analyze the following candidate.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

IMPORTANT:

Return ONLY JSON.

Follow the provided schema EXACTLY.

The "title" field is mandatory and must contain a concise title for the interview report based on the job role (e.g., "Backend Developer (Node.js) Interview Assessment").

technicalQuestions must be an array of objects.

behavioralQuestions must be an array of objects.

skillGaps must be an array of objects.

preparationPlan must be an array of objects.

Do NOT invent any additional fields.

Do NOT wrap the JSON inside markdown.

Do NOT explain your answer.


Generate exactly:

- 5 technicalQuestions
- 5 behavioralQuestions
- 5 skillGaps
- 7 preparationPlan entries (days 1-7)

Every technicalQuestions item must contain:
- question
- intention
- answer

Every behavioralQuestions item must contain:
- question
- intention
- answer

Every skillGap must contain:
- skill
- severity

Every preparationPlan item must contain:
- day
- focus
- tasks


`;

    const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: interviewReportSchema,
            temperature: 0.2,
        },
    });

    const report = JSON.parse(response.text);

   // console.log(report);
   // console.log(JSON.stringify(report, null, 2));


    return JSON.parse(response.text);
}

async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }
    })

    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({resume,selfDescription,jobDescription}){
    
    const resumePdfSchema = {
    type: Type.OBJECT,
    properties: {
        html: {
            type: Type.STRING,
            description:
                "A complete HTML document for a professional ATS-friendly resume. It must start with <!DOCTYPE html>, contain html, head, style and body tags, use embedded CSS only, contain no JavaScript, and be directly renderable by Puppeteer."
        }
    },
    required: ["html"]
   };

     const prompt = `
Generate a professional resume for the candidate.

Candidate Resume:
${resume}

Self Description:
${selfDescription}

Target Job Description:
${jobDescription}

IMPORTANT:

Return ONLY JSON.

Follow the provided schema EXACTLY.

The "html" field is mandatory.

The value of "html" must be a complete HTML document.

Requirements:
- Start with <!DOCTYPE html>.
- Include <html>, <head>, <style>, and <body>.
- Use embedded CSS only.
- Do NOT use JavaScript.
- Do NOT use external CSS libraries.
- Do NOT use external fonts.
- Do NOT wrap the HTML in markdown.

Resume Requirements:
- Tailor the resume to the given job description.
- Keep it ATS friendly.
- Keep the design clean and professional.
- Use modern typography and spacing.
- Keep it within one page whenever possible.
- Highlight the candidate's strongest skills, projects, and experience.
- Make the content sound natural and human-written.
`;

   const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
        responseMimeType: "application/json",
        responseSchema: resumePdfSchema
    }
});

        const jsonContent = JSON.parse(response.text);

        const pdfBuffer = await generatePdfFromHtml(jsonContent.html);

        return pdfBuffer;
}


module.exports ={generateInterviewReport,generateResumePdf};
