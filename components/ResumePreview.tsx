'use client'

import { DocumentTextIcon, ArrowDownTrayIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

interface ResumePreviewProps {
  content: string
  isLoading: boolean
  title: string
}

export default function ResumePreview({ content, isLoading, title }: ResumePreviewProps) {
  const [copied, setCopied] = useState(false)
  
  // Ensure content is always a string
  const safeContent = typeof content === 'string' ? content : ''

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(safeContent)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy text:', error)
    }
  }

  const handleDownload = () => {
    const element = document.createElement('a')
    const file = new Blob([safeContent], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)
    element.download = 'tailored-resume.txt'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  if (isLoading) {
    return (
      <div className="card">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Tailoring Your Resume
          </h3>
          <p className="text-gray-600">
            Our AI is analyzing your experience and customizing your resume...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <DocumentTextIcon className="h-6 w-6 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        
        {safeContent && (
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ClipboardDocumentIcon className="h-4 w-4" />
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center space-x-2 px-3 py-2 text-sm text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <ArrowDownTrayIcon className="h-4 w-4" />
              <span>Download</span>
            </button>
          </div>
        )}
      </div>

      {safeContent ? (
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
            <pre className="text-sm text-gray-800 whitespace-pre-wrap font-mono leading-relaxed">
              {safeContent}
            </pre>
          </div>
          
          {title === "Tailored Resume" && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                </div>
                <div className="text-sm text-green-800">
                  <p className="font-medium">Resume Successfully Tailored!</p>
                  <p className="mt-1">
                    Your resume has been customized based on the job description and your selected experiences. 
                    You can copy or download the tailored version.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-12 text-gray-500">
          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-300 mb-4" />
          <p className="text-lg font-medium">No resume content yet</p>
          <p className="text-sm">Upload a resume to see the preview here</p>
        </div>
      )}
    </div>
  )
}
