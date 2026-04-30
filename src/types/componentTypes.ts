export type ComponentType = 'unit' | 'assessment'

export interface ComponentMetadata {
  assessment?: {
    maxScore: number
    passingScore: number
  }
  unit?: {
    recommendedMinutes?: number
  }
}

export interface LearningComponent {
  id: string
  title: string
  shortDescription: string
  type: ComponentType
  approximateDurationMinutes: number
  metadata?: ComponentMetadata
}

export interface AvailableComponentsResponse {
  items: LearningComponent[]
  totalCount: number
}
