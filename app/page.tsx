'use client'

import { useState } from 'react'
import ResumeUpload from '@/components/ResumeUpload'
import JobDescriptionInput from '@/components/JobDescriptionInput'
import TailorButton from '@/components/TailorButton'
import ExperienceSelector from '@/components/ExperienceSelector'
import ResumePreview from '@/components/ResumePreview'
import Header from '@/components/Header'

export default function Home() {
  const [resumeContent, setResumeContent] = useState<string>('')
  const [jobDescription, setJobDescription] = useState<string>('')
  const [showExperienceSelector, setShowExperienceSelector] = useState(false)
  const [selectedExperiences, setSelectedExperiences] = useState<string[]>([])
  const [tailoredResume, setTailoredResume] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  const handleTailorClick = () => {
    if (!resumeContent || !jobDescription) {
      alert('Please upload a resume and enter a job description first.')
      return
    }
    setShowExperienceSelector(true)
  }

  const handleExperienceSelection = async (experiences: string[]) => {
    setSelectedExperiences(experiences)
    setShowExperienceSelector(false)
    setIsLoading(true)
    
    try {
      // Here you would call your AI service to tailor the resume
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock tailored resume content
      const tailored = `Tailored Resume based on selected experiences: ${experiences.join(', ')}\n\n${resumeContent}`
      setTailoredResume(tailored)
    } catch (error) {
      console.error('Error tailoring resume:', error)
      alert('Error tailoring resume. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Resume Tailor
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Upload your resume, add a job description, and let AI customize your experience 
            to match the perfect opportunity.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="space-y-6">
            <ResumeUpload 
              onResumeUpload={setResumeContent}
              resumeContent={resumeContent}
            />
            
            <JobDescriptionInput 
              value={jobDescription}
              onChange={setJobDescription}
            />
            
            <TailorButton 
              onClick={handleTailorClick}
              disabled={!resumeContent || !jobDescription}
            />
          </div>

          <div className="space-y-6">
            <ResumePreview 
              content={tailoredResume || resumeContent}
              isLoading={isLoading}
              title={tailoredResume ? "Tailored Resume" : "Original Resume"}
            />
          </div>
        </div>

        {showExperienceSelector && (
          <ExperienceSelector
            resumeContent={resumeContent}
            jobDescription={jobDescription}
            onSelection={handleExperienceSelection}
            onCancel={() => setShowExperienceSelector(false)}
          />
        )}
      </div>
    </main>
  )
}
