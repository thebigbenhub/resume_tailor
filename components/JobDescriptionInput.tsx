'use client'

import { ClipboardDocumentIcon } from '@heroicons/react/24/outline'

interface JobDescriptionInputProps {
  value: string
  onChange: (value: string) => void
}

export default function JobDescriptionInput({ value, onChange }: JobDescriptionInputProps) {
  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      onChange(text)
    } catch (error) {
      console.error('Failed to read clipboard:', error)
      // Fallback: focus the textarea so user can paste manually
      const textarea = document.getElementById('job-description') as HTMLTextAreaElement
      textarea?.focus()
    }
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Job Description</h3>
        <button
          onClick={handlePaste}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 text-sm font-medium transition-colors"
        >
          <ClipboardDocumentIcon className="h-4 w-4" />
          <span>Paste from clipboard</span>
        </button>
      </div>

      <div className="space-y-3">
        <textarea
          id="job-description"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste the job description here to customize your resume accordingly..."
          className="input-field min-h-[200px] resize-none"
          rows={8}
        />
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>
            {value.length} characters
          </span>
          <span>
            {value.length > 0 ? `${Math.ceil(value.length / 200)} sentences estimated` : ''}
          </span>
        </div>
      </div>

      {value && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            ✓ Job description added! The AI will analyze this to tailor your resume.
          </p>
        </div>
      )}
    </div>
  )
}
