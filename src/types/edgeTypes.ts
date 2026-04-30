import { ComponentType } from './componentTypes'

export type ConditionMetric =
  | 'score'
  | 'score_range'
  | 'passed'
  | 'completion'
  | 'percentage_completion'
  | 'time_spent_minutes'

export type ConditionOperator = 'eq' | 'ne' | 'lt' | 'lte' | 'gt' | 'gte' | 'between'

export interface ConditionRange {
  min: number
  max: number
  minInclusive?: boolean
  maxInclusive?: boolean
}

export interface ConditionRule {
  id: string
  sourceType: ComponentType
  sourceNodeId: string
  metric: ConditionMetric
  operator: ConditionOperator
  value?: number | string | boolean
  range?: ConditionRange
}

export interface EdgeConditions {
  operator: 'AND' | 'OR'
  rules: ConditionRule[]
}

export interface SerializedEdge {
  id: string
  sourceNodeId: string
  targetNodeId: string
  label?: string
  priority?: number
  isDefault?: boolean
  conditions: EdgeConditions
}
