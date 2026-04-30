import { Edge, Node } from '@xyflow/react'
import { BuilderNodeData, CanvasState, LearningPathPayload, SerializedEdge, SerializedNode } from '@/types'

export const serializeGraph = (
  pathId: string,
  pathName: string,
  status: 'draft' | 'published',
  nodes: Node<BuilderNodeData>[],
  edges: Edge[],
  canvas: CanvasState
): LearningPathPayload => ({
  id: pathId,
  name: pathName,
  status,
  version: 1,
  canvas,
  nodes: nodes.map<SerializedNode>((node) => ({
    id: node.id,
    componentId: node.data.componentId,
    type: node.data.type,
    label: node.data.title,
    description: node.data.description,
    difficulty: node.data.difficulty,
    position: node.position,
    config: {
      approximateDurationMinutes: node.data.duration,
      assessment: node.data.metadata?.assessment,
    },
  })),
  edges: edges.map<SerializedEdge>((edge) => ({
    id: edge.id,
    sourceNodeId: edge.source,
    targetNodeId: edge.target,
    label: edge.label as string,
    priority: (edge.data?.priority as number) ?? 1,
    isDefault: (edge.data?.isDefault as boolean) ?? false,
    conditions: edge.data?.conditions ?? { operator: 'AND', rules: [] },
  })),
})

export const deserializeGraph = (payload: LearningPathPayload) => ({
  canvas: payload.canvas || { zoom: 1, offsetX: 0, offsetY: 0 },
  nodes: payload.nodes.map<Node<BuilderNodeData>>((node) => ({
    id: node.id,
    type: 'builderNode',
    position: node.position,
    data: {
      componentId: node.componentId,
      title: node.label,
      description: node.description,
      type: node.type,
      difficulty: node.difficulty,
      duration: node.config?.approximateDurationMinutes ?? 0,
      metadata: {
        assessment: node.config?.assessment,
      },
    },
  })),
  edges: payload.edges.map<Edge>((edge) => ({
    id: edge.id,
    source: edge.sourceNodeId,
    target: edge.targetNodeId,
    label: edge.label,
    type: 'smoothstep',
    animated: false,
    markerEnd: { type: 'arrowclosed' },
    data: {
      priority: edge.priority,
      isDefault: edge.isDefault,
      conditions: edge.conditions,
    },
  })),
})

export const validateGraph = (nodes: Node<BuilderNodeData>[], edges: Edge[]): string[] => {
  const errors: string[] = []
  if (nodes.length < 2) errors.push('At least two nodes are required (Start and one content node).')
  if (!edges.length) errors.push('At least one connection is required.')
  const nodeIds = new Set(nodes.map((node) => node.id))
  edges.forEach((edge) => {
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      errors.push(`Edge ${edge.id} links missing node.`)
    }
  })
  return errors
}
