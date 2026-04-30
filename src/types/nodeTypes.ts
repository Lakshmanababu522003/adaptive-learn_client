import { ComponentType } from './componentTypes'

export type BuilderNodeType = ComponentType | 'start' | 'group' | 'end'

export interface BuilderNodeData {
  componentId: string
  title: string
  description?: string
  type: BuilderNodeType
  difficulty?: 'easy' | 'medium' | 'advanced'
  duration: number
  metadata?: any // Original component metadata
}

export interface NodeConfig {
  approximateDurationMinutes?: number
  assessment?: {
    maxScore: number
    passingScore: number
  }
}

export interface SerializedNode {
  id: string
  componentId: string
  type: BuilderNodeType
  label: string
  description?: string
  difficulty?: 'easy' | 'medium' | 'advanced'
  position: { x: number; y: number }
  config?: NodeConfig
}

export interface CanvasState {
  zoom: number
  offsetX: number
  offsetY: number
}

export interface LearningPathPayload {
  id: string
  name: string
  description?: string
  status: 'draft' | 'published'
  version: number
  canvas: CanvasState
  nodes: SerializedNode[]
  edges: any[] // Will be SerializedEdge from edgeTypes
}
