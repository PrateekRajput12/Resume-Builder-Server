import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

const parseJSON = (text) => {
  const cleaned = text.replace(/```json\n?|\n?```/g, '').trim()
  return JSON.parse(cleaned)
}

export const scoreResumeVsJD = async (resumeText, jobDescription) => {
  const prompt = `
You are an expert ATS (Applicant Tracking System) and senior HR specialist.
Analyze this resume against the job description carefully.

RESUME:
${resumeText}

JOB DESCRIPTION:
${jobDescription}

Return ONLY valid JSON in this exact format, no extra text:
{
  "overallScore": 78,
  "breakdown": {
    "keywordMatch": 80,
    "experienceMatch": 75,
    "skillsMatch": 85,
    "educationMatch": 70,
    "formatting": 90
  },
  "matchedKeywords": ["React", "Node.js", "MongoDB"],
  "missingKeywords": ["Docker", "AWS", "TypeScript"],
  "strengths": ["Strong project experience", "Relevant tech stack"],
  "improvements": [
    "Add Docker experience or mention containerization",
    "Include metrics in experience bullets e.g. improved performance by 40%",
    "Add a LinkedIn URL to your contact section"
  ],
  "verdict": "Good match but missing cloud experience which is critical for this role"
}
`
  const result = await model.generateContent(prompt)
  return parseJSON(result.response.text())
}

export const improveBulletPoint = async (bullet, role, company) => {
  const prompt = `
Improve this resume bullet point to be more impactful and ATS-friendly.
Start with a strong action verb. Add metrics or quantifiable results if possible.
Role: ${role} at ${company}
Original: ${bullet}

Return ONLY the improved bullet point text, nothing else.
`
  const result = await model.generateContent(prompt)
  return result.response.text().trim()
}

export const generateSummary = async (resumeData) => {
  const latestRole = resumeData.experience?.[0]?.role || 'Fresher'
  const skills = resumeData.skills?.technical?.slice(0, 6).join(', ') || ''
  const expCount = resumeData.experience?.length || 0

  const prompt = `
Write a professional resume summary (3-4 sentences) for this person.
Make it ATS-friendly, first-person free, and impactful.

Name: ${resumeData.personal?.fullName}
Latest Role: ${latestRole}
Years of Experience: ${expCount} roles
Key Skills: ${skills}
Projects: ${resumeData.projects?.length || 0} notable projects

Return ONLY the summary paragraph, nothing else.
`
  const result = await model.generateContent(prompt)
  return result.response.text().trim()
}

export const suggestSkills = async (jobTitle, currentSkills) => {
  const prompt = `
For a "${jobTitle}" role, suggest the most relevant technical skills missing from this resume.
Current skills: ${currentSkills.join(', ')}

Return ONLY a JSON array of up to 10 skill strings, no extra text.
Example: ["Docker", "AWS", "Redis"]
`
  const result = await model.generateContent(prompt)
  return parseJSON(result.response.text())
}

