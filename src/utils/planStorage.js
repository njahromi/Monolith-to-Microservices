export const STORAGE_KEY = 'microservices-migration-data'
export const STORAGE_VERSION = 1

export const initialState = {
  systemData: {
    name: '',
    description: '',
    technology: '',
    teamSize: 0,
    deploymentFrequency: '',
    changeFailureRate: '',
    meanTimeToRecovery: '',
    leadTime: '',
    codebaseSize: '',
    databaseType: '',
    externalDependencies: [],
    businessDomains: [],
    technicalDebt: '',
    performanceIssues: [],
    scalabilityIssues: [],
  },
  identifiedServices: [],
  migrationStrategy: '',
  timeline: {
    startDate: '',
    endDate: '',
    phases: [],
  },
  cloudProvider: '',
  recommendedServices: [],
  architecturePatterns: [],
  identifiedRisks: [],
  mitigationStrategies: [],
  riskScore: 0,
  isAnalysisComplete: false,
  isDecompositionComplete: false,
  isPlanningComplete: false,
  isArchitectureComplete: false,
  isRiskAssessmentComplete: false,
}

const asArray = (value) => (Array.isArray(value) ? value : [])

export const mergeSavedState = (saved) => {
  const source = saved && typeof saved === 'object' ? saved : {}
  const systemData = source.systemData && typeof source.systemData === 'object'
    ? source.systemData
    : {}
  const timeline = source.timeline && typeof source.timeline === 'object'
    ? source.timeline
    : {}

  return {
    ...initialState,
    ...source,
    systemData: {
      ...initialState.systemData,
      ...systemData,
      externalDependencies: asArray(systemData.externalDependencies),
      businessDomains: asArray(systemData.businessDomains),
      performanceIssues: asArray(systemData.performanceIssues),
      scalabilityIssues: asArray(systemData.scalabilityIssues),
    },
    identifiedServices: asArray(source.identifiedServices),
    timeline: {
      ...initialState.timeline,
      ...timeline,
      phases: asArray(timeline.phases),
    },
    recommendedServices: asArray(source.recommendedServices),
    architecturePatterns: asArray(source.architecturePatterns),
    identifiedRisks: asArray(source.identifiedRisks),
    mitigationStrategies: asArray(source.mitigationStrategies),
  }
}

export const parseStoredPlan = (raw) => {
  const parsed = JSON.parse(raw)
  if (parsed && typeof parsed === 'object' && parsed.data) {
    return mergeSavedState(parsed.data)
  }
  return mergeSavedState(parsed)
}

export const serializePlan = (state) => JSON.stringify({
  version: STORAGE_VERSION,
  data: state,
})

export const downloadPlan = (state) => {
  const blob = new Blob([JSON.stringify({ version: STORAGE_VERSION, data: state }, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const stamp = new Date().toISOString().slice(0, 10)
  link.href = url
  link.download = `migration-plan-${stamp}.json`
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

export const parseListInput = (value) =>
  value.split(',').map((item) => item.trim()).filter(Boolean)
