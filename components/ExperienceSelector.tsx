'use client'

import { useState } from 'react'
import { XMarkIcon, CheckIcon, PlusIcon } from '@heroicons/react/24/outline'

interface ExperienceSelectorProps {
  resumeContent: string
  jobDescription: string
  onSelection: (experiences: string[]) => void
  onCancel: () => void
}

interface ExperienceOption {
  id: string
  title: string
  description: string
  type: 'work' | 'skills' | 'summary'
  selected: boolean
}

export default function ExperienceSelector({ 
  resumeContent, 
  jobDescription, 
  onSelection, 
  onCancel 
}: ExperienceSelectorProps) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [customFeatures, setCustomFeatures] = useState<string[]>([''])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  // Mock experience options based on resume content
  const experienceOptions: ExperienceOption[] = [
    {
      id: 'work-senior-dev',
      title: 'Senior Software Developer Experience',
      description: 'Customize your role at TechCorp Inc. to better match the job requirements',
      type: 'work',
      selected: false
    },
    {
      id: 'work-startup',
      title: 'Startup Experience',
      description: 'Tailor your StartupXYZ experience to highlight relevant achievements',
      type: 'work',
      selected: false
    },
    {
      id: 'skills-tech',
      title: 'Technical Skills',
      description: 'Update your technical skills to match the job requirements',
      type: 'skills',
      selected: false
    },
    {
      id: 'summary',
      title: 'Professional Summary',
      description: 'Rewrite your summary to align with the target role',
      type: 'summary',
      selected: false
    }
  ]

  const handleOptionToggle = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId) 
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    )
  }

  const handleCustomFeatureChange = (index: number, value: string) => {
    const newFeatures = [...customFeatures]
    newFeatures[index] = value
    setCustomFeatures(newFeatures)
  }

  const addCustomFeature = () => {
    setCustomFeatures([...customFeatures, ''])
  }

  const removeCustomFeature = (index: number) => {
    if (customFeatures.length > 1) {
      const newFeatures = customFeatures.filter((_, i) => i !== index)
      setCustomFeatures(newFeatures)
    }
  }

  const handleProceed = async () => {
    if (selectedOptions.length === 0) {
      alert('Please select at least one experience to customize.')
      return
    }

    setIsAnalyzing(true)
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Combine selected options with custom features
      const allSelections = [
        ...selectedOptions,
        ...customFeatures.filter(feature => feature.trim() !== '')
      ]
      
      onSelection(allSelections)
    } catch (error) {
      console.error('Error analyzing selections:', error)
      alert('Error processing your selections. Please try again.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">
              Select Experience to Customize
            </h2>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
          <p className="text-gray-600 mt-2">
            Choose which parts of your resume you'd like us to tailor for this job opportunity.
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Experience Options */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Resume Sections
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experienceOptions.map((option) => (
                <div
                  key={option.id}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedOptions.includes(option.id)
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleOptionToggle(option.id)}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOptions.includes(option.id)
                        ? 'border-primary-500 bg-primary-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedOptions.includes(option.id) && (
                        <CheckIcon className="h-3 w-3 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{option.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{option.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Features */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Add Custom Features
            </h3>
            <p className="text-gray-600 mb-4">
              Describe any additional features or experiences you'd like to add to your resume.
            </p>
            <div className="space-y-3">
              {customFeatures.map((feature, index) => (
                <div key={index} className="flex space-x-3">
                  <input
                    type="text"
                    value={feature}
                    onChange={(e) => handleCustomFeatureChange(index, e.target.value)}
                    placeholder="e.g., Add cloud computing experience, Include leadership examples..."
                    className="input-field flex-1"
                  />
                  {customFeatures.length > 1 && (
                    <button
                      onClick={() => removeCustomFeature(index)}
                      className="px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addCustomFeature}
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <PlusIcon className="h-4 w-4" />
                <span>Add another feature</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
            <button
              onClick={onCancel}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={handleProceed}
              disabled={isAnalyzing || selectedOptions.length === 0}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? 'Analyzing...' : 'Proceed with Tailoring'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
