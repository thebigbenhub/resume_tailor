'use client'

import { SparklesIcon } from '@heroicons/react/24/outline'

interface TailorButtonProps {
  onClick: () => void
  disabled: boolean
}

export default function TailorButton({ onClick, disabled }: TailorButtonProps) {
  return (
    <div className="card">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Ready to Tailor Your Resume?
        </h3>
        
        <p className="text-gray-600 mb-6">
          Our AI will analyze your resume and the job description to suggest 
          the best ways to customize your experience and skills.
        </p>
        
        <button
          onClick={onClick}
          disabled={disabled}
          className={`
            relative inline-flex items-center space-x-3 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-200 transform hover:scale-105
            ${disabled 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
              : 'bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg hover:shadow-xl'
            }
          `}
        >
          <SparklesIcon className="h-6 w-6" />
          <span>Tailor My Resume</span>
        </button>
        
        {disabled && (
          <p className="text-sm text-gray-500 mt-3">
            Please upload a resume and add a job description first
          </p>
        )}
      </div>
      
      {!disabled && (
        <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg border border-primary-100">
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
            </div>
            <div className="text-sm text-primary-800">
              <p className="font-medium">What happens next?</p>
              <p className="mt-1">
                You'll be able to select which parts of your work experience to customize, 
                and our AI will generate tailored content that matches the job requirements.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
