import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CloudIcon,
  CogIcon,
  DocumentTextIcon,
  ArrowPathIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline'
import { useApp } from '../hooks/useApp'
import { downloadPlan, parseStoredPlan } from '../utils/planStorage'

const Navbar = ({ onMenuClick }) => {
  const { state, actions } = useApp()
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [importError, setImportError] = useState('')
  const fileInputRef = useRef(null)

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all data? This action cannot be undone.')) {
      actions.resetApplication()
      setSettingsOpen(false)
    }
  }

  const handleExport = () => {
    downloadPlan(state)
  }

  const handleImport = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const text = await file.text()
      actions.loadSavedData(parseStoredPlan(text))
      setImportError('')
      setSettingsOpen(false)
    } catch {
      setImportError('That file could not be imported. Choose a JSON plan exported from this app.')
    }
  }

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={onMenuClick}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
                aria-label="Open navigation"
              >
                <Bars3Icon className="w-6 h-6" />
              </button>
              <Link to="/" className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-primary-600 rounded-lg">
                  <CloudIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-gradient">Monolith to Microservices</h1>
                  <p className="text-xs text-gray-500 hidden sm:block">Migration Planning Tool</p>
                </div>
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
                <span>Progress:</span>
                <div className="flex items-center space-x-1">
                  {[
                    { key: 'isAnalysisComplete', label: 'Analysis' },
                    { key: 'isDecompositionComplete', label: 'Decomposition' },
                    { key: 'isPlanningComplete', label: 'Planning' },
                    { key: 'isArchitectureComplete', label: 'Architecture' },
                    { key: 'isRiskAssessmentComplete', label: 'Risk' },
                  ].map((step, index) => (
                    <div key={step.key} className="flex items-center" title={step.label}>
                      <div className={`w-2 h-2 rounded-full ${
                        state[step.key] ? 'bg-success-500' : 'bg-gray-300'
                      }`} />
                      {index < 4 && <div className="w-1 h-0.5 bg-gray-300 mx-1" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors"
                  title="Reset Application"
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Reset</span>
                </button>

                <button
                  type="button"
                  onClick={handleExport}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors"
                  title="Export plan as JSON"
                >
                  <DocumentTextIcon className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Export</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  className="flex items-center space-x-1 text-gray-600 hover:text-gray-800 transition-colors"
                  title="Settings"
                >
                  <CogIcon className="w-4 h-4" />
                  <span className="hidden sm:inline text-sm">Settings</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-gray-900/40"
            aria-label="Close settings"
            onClick={() => setSettingsOpen(false)}
          />
          <div className="relative card w-full max-w-md" role="dialog" aria-modal="true" aria-labelledby="settings-title">
            <h2 id="settings-title" className="text-xl font-semibold text-gray-900 mb-2">Settings</h2>
            <p className="text-sm text-gray-600 mb-4">
              Import a previously exported plan, or reset the current workspace.
            </p>
            {importError && (
              <p className="text-sm text-danger-700 bg-danger-50 border border-danger-200 rounded-lg p-3 mb-4">
                {importError}
              </p>
            )}
            <div className="flex flex-col space-y-3">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => fileInputRef.current?.click()}
              >
                Import plan JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={handleImport}
              />
              <button type="button" className="btn-secondary" onClick={handleExport}>
                Export current plan
              </button>
              <button type="button" className="btn-secondary" onClick={handleReset}>
                Reset all data
              </button>
              <button type="button" className="btn-primary" onClick={() => setSettingsOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
