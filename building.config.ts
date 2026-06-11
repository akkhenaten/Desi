export type ModuleCode =
  | 'R1' | 'R2' | 'R3' | 'R4' | 'R5' | 'R6' | 'R7' | 'R8' | 'R9' | 'R10' | 'R11' | 'R12'
  | 'O1' | 'O2' | 'O3' | 'O4' | 'O5' | 'O6' | 'O7' | 'O8' | 'O9' | 'O10'
  | 'O11' | 'O12' | 'O13' | 'O14' | 'O15' | 'O16' | 'O17' | 'O18'
  | 'A1' | 'A2' | 'A3' | 'A4' | 'A5'
  | 'I1' | 'I2' | 'I3' | 'I4' | 'I5'

export interface BuildingConfig {
  id: string
  name: string
  logo: string
  accentColour: string
  enabledModules: ModuleCode[]
  aiRateLimit: number
  dataRetention: {
    auditLogs: number    // days
    parcels: number      // days
    communications: number
  }
  timezone: string
  locale: string
  currency: string
}

export const buildingConfig: BuildingConfig = {
  id: import.meta.env.VITE_BUILDING_ID ?? 'dev-building',
  name: import.meta.env.VITE_BUILDING_NAME ?? 'New Eidyn',
  logo: '/assets/logo.svg',
  accentColour: '#F5620F',
  enabledModules: [
    'R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7', 'R8', 'R9', 'R10', 'R11', 'R12',
    'O1', 'O2', 'O3', 'O4', 'O5', 'O6', 'O7', 'O8', 'O9', 'O10',
    'O11', 'O12', 'O13', 'O14', 'O15', 'O16', 'O17', 'O18',
    'A1', 'A2', 'A3', 'A4', 'A5',
    'I1', 'I2', 'I3', 'I4', 'I5',
  ],
  aiRateLimit: 100,
  dataRetention: {
    auditLogs: 2555,   // 7 years
    parcels: 90,
    communications: 365,
  },
  timezone: 'Europe/London',
  locale: 'en-GB',
  currency: 'GBP',
}
