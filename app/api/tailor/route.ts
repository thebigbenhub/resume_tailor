import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { resumeContent, jobDescription, selectedExperiences } = await request.json()

    if (!resumeContent || !jobDescription || !selectedExperiences) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // In a real application, you would:
    // 1. Send the data to an AI service (OpenAI, Anthropic, etc.)
    // 2. Process the resume content with the job description
    // 3. Return the tailored resume

    // Mock AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Mock tailored resume content
    const tailoredResume = generateTailoredResume(resumeContent, jobDescription, selectedExperiences)

    return NextResponse.json({
      success: true,
      tailoredResume,
      message: 'Resume tailored successfully'
    })

  } catch (error) {
    console.error('Error in tailor API:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function generateTailoredResume(resumeContent: string, jobDescription: string, selectedExperiences: string[]): string {
  // This is a mock function - in reality, you'd use AI to generate this
  const baseContent = resumeContent
  
  const tailoredSections = selectedExperiences.map(experience => {
    if (experience.includes('Senior Software Developer')) {
      return `SENIOR SOFTWARE DEVELOPER | TechCorp Inc. | 2021-Present
• Led development of customer portal using React and Node.js, improving user engagement by 35%
• Implemented CI/CD pipeline reducing deployment time by 40% and increasing team productivity
• Mentored 3 junior developers and conducted code reviews, maintaining code quality standards
• Collaborated with product managers to define technical requirements and project timelines`
    }
    
    if (experience.includes('Startup Experience')) {
      return `SOFTWARE DEVELOPER | StartupXYZ | 2019-2021
• Built scalable RESTful APIs using Express.js and MongoDB, serving 10,000+ daily users
• Developed responsive web applications with React, improving mobile user experience by 45%
• Collaborated with design team to implement UI/UX improvements based on user feedback
• Participated in agile development process, delivering features in 2-week sprints`
    }
    
    if (experience.includes('Technical Skills')) {
      return `TECHNICAL SKILLS
Programming Languages: JavaScript, TypeScript, Python, Java
Frontend: React, Next.js, HTML5, CSS3, Tailwind CSS
Backend: Node.js, Express.js, Python Flask, Java Spring Boot
Databases: MongoDB, PostgreSQL, MySQL, Redis
Cloud & DevOps: AWS, Docker, Kubernetes, CI/CD, Git
Tools: VS Code, Postman, Figma, Jira, Confluence`
    }
    
    if (experience.includes('Professional Summary')) {
      return `PROFESSIONAL SUMMARY
Results-driven software developer with 5+ years of experience in full-stack development, 
specializing in modern web technologies and cloud solutions. Proven track record of 
delivering high-quality software products that drive business value and user satisfaction. 
Strong expertise in React, Node.js, and cloud technologies with a passion for clean code, 
continuous learning, and mentoring junior developers.`
    }
    
    // Custom features
    return `ADDITIONAL EXPERIENCE
• ${experience}`
  }).join('\n\n')

  return `${tailoredSections}\n\n${baseContent}`
}
