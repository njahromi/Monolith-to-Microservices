import { createContext, useReducer, useEffect, useMemo, useState } from 'react'
import {
  STORAGE_KEY,
  initialState,
  mergeSavedState,
  parseStoredPlan,
  serializePlan,
} from '../utils/planStorage'

export const AppContext = createContext()

const appReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_SYSTEM_DATA':
      return {
        ...state,
        systemData: { ...state.systemData, ...action.payload },
      }

    case 'SET_IDENTIFIED_SERVICES':
      return {
        ...state,
        identifiedServices: action.payload,
        isDecompositionComplete: action.payload.length > 0,
      }

    case 'SET_MIGRATION_PLAN':
      return {
        ...state,
        migrationStrategy: action.payload.strategy,
        timeline: {
          ...state.timeline,
          ...action.payload.timeline,
        },
        isPlanningComplete: Boolean(action.payload.strategy),
      }

    case 'SET_CLOUD_ARCHITECTURE':
      return {
        ...state,
        cloudProvider: action.payload.provider,
        recommendedServices: action.payload.services,
        architecturePatterns: action.payload.patterns,
        isArchitectureComplete: Boolean(action.payload.provider),
      }

    case 'SET_RISK_ASSESSMENT':
      return {
        ...state,
        identifiedRisks: action.payload.risks,
        mitigationStrategies: action.payload.strategies,
        riskScore: action.payload.score,
        isRiskAssessmentComplete: action.payload.risks.length > 0,
      }

    case 'COMPLETE_ANALYSIS':
      return {
        ...state,
        isAnalysisComplete: true,
      }

    case 'RESET_APPLICATION':
      return initialState

    case 'LOAD_SAVED_DATA':
      return mergeSavedState(action.payload)

    default:
      return state
  }
}

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY)
    if (savedData) {
      try {
        dispatch({ type: 'LOAD_SAVED_DATA', payload: parseStoredPlan(savedData) })
      } catch (error) {
        console.error('Error loading saved data:', error)
      }
    }
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    localStorage.setItem(STORAGE_KEY, serializePlan(state))
  }, [state, hydrated])

  const value = useMemo(() => ({
    state,
    hydrated,
    actions: {
      updateSystemData: (data) => dispatch({ type: 'UPDATE_SYSTEM_DATA', payload: data }),
      setIdentifiedServices: (services) => dispatch({ type: 'SET_IDENTIFIED_SERVICES', payload: services }),
      setMigrationPlan: (plan) => dispatch({ type: 'SET_MIGRATION_PLAN', payload: plan }),
      setCloudArchitecture: (architecture) => dispatch({ type: 'SET_CLOUD_ARCHITECTURE', payload: architecture }),
      setRiskAssessment: (assessment) => dispatch({ type: 'SET_RISK_ASSESSMENT', payload: assessment }),
      completeAnalysis: () => dispatch({ type: 'COMPLETE_ANALYSIS' }),
      resetApplication: () => dispatch({ type: 'RESET_APPLICATION' }),
      loadSavedData: (data) => dispatch({ type: 'LOAD_SAVED_DATA', payload: data }),
    },
  }), [state, hydrated])

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
