'use client'

import { useState, useRef } from 'react'
import { DocumentArrowUpIcon, DocumentTextIcon, XMarkIcon } from '@heroicons/react/24/outline'

interface ResumeUploadProps {
  onResumeUpload: (content: string) => void
  resumeContent: string
}

export default function ResumeUpload({ onResumeUpload, resumeContent }: ResumeUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [fileName, setFileName] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = async (file: File) => {
    if (!file.type.includes('pdf') && !file.type.includes('word') && !file.type.includes('docx')) {
      alert('Please upload a PDF or Word document (.pdf, .doc, .docx)')
      return
    }

    setFileName(file.name)
    setIsProcessing(true)

    try {
      // In a real app, you would send this file to your backend
      // For now, we'll simulate the process
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock resume content extraction
      const mockContent = `Extracted Resume Content from ${file.name}:

PROFESSIONAL SUMMARY
Experienced software developer with 5+ years in full-stack development, specializing in React, Node.js, and cloud technologies.

WORK EXPERIENCE

Senior Software Developer | TechCorp Inc. | 2021-Present
• Led development of customer portal using React and Node.js
• Implemented CI/CD pipeline reducing deployment time by 40%
• Mentored 3 junior developers and conducted code reviews

Software Developer | StartupXYZ | 2019-2021
• Built RESTful APIs using Express.js and MongoDB
• Developed responsive web applications with React
• Collaborated with design team to implement UI/UX improvements

EDUCATION
Bachelor of Science in Computer Science | University of Technology | 2019

SKILLS
JavaScript, TypeScript, React, Node.js, Python, AWS, Docker, Git`
      
      // Ensure the callback is called with a valid string
      if (typeof onResumeUpload === 'function') {
        onResumeUpload(mockContent)
      }
    } catch (error) {
      console.error('Error processing file:', error)
      alert('Error processing file. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleRemoveFile = () => {
    setFileName('')
    onResumeUpload('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Upload Resume</h3>
        {fileName && (
          <button
            onClick={handleRemoveFile}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      {!fileName ? (
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging
              ? 'border-primary-500 bg-primary-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <DocumentArrowUpIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <div className="space-y-2">
            <p className="text-lg font-medium text-gray-900">
              Drop your resume here, or{' '}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                browse
              </button>
            </p>
            <p className="text-sm text-gray-500">
              Supports PDF, DOC, and DOCX files up to 10MB
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <DocumentTextIcon className="h-8 w-8 text-primary-600" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {fileName}
              </p>
              <p className="text-sm text-gray-500">
                {isProcessing ? 'Processing...' : 'Ready for tailoring'}
              </p>
            </div>
          </div>
        </div>
      )}

      {resumeContent && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-800">
            ✓ Resume uploaded successfully! You can now proceed to tailor it.
          </p>
        </div>
      )}
    </div>
  )
}
