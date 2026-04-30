import { create } from 'zustand'
import { Edge, Node } from '@xyflow/react'
import { BuilderNodeData, LearningComponent, CanvasState } from '@/types'

interface BuilderStoreState {
  components: LearningComponent[]
  nodes: Node<BuilderNodeData>[]
  edges: Edge[]
  selectedNodeId: string | null
  selectedEdgeId: string | null
  pathId: string
  pathName: string
  status: 'draft' | 'published'
  loading: boolean
  canvas: CanvasState
  historyPast: Array<{ nodes: Node<BuilderNodeData>[]; edges: Edge[] }>
  historyFuture: Array<{ nodes: Node<BuilderNodeData>[]; edges: Edge[] }>
  setLoading: (loading: boolean) => void
  setPathMeta: (meta: { pathId: string; pathName: string; status: 'draft' | 'published' }) => void
  setComponents: (components: LearningComponent[]) => void
  setNodes: (nodes: Node<BuilderNodeData>[]) => void
  setEdges: (edges: Edge[]) => void
  setCanvas: (canvas: Partial<CanvasState>) => void
  setGraphWithHistory: (nodes: Node<BuilderNodeData>[], edges: Edge[]) => void
  undo: () => void
  redo: () => void
  selectNode: (nodeId: string | null) => void
  selectEdge: (edgeId: string | null) => void
}

export const useBuilderStore = create<BuilderStoreState>((set) => ({
  components: [],
  nodes: [],
  edges: [],
  selectedNodeId: null,
  selectedEdgeId: null,
  pathId: 'lp-demo-1',
  pathName: 'Adaptive SAT Test',
  status: 'draft',
  loading: true,
  canvas: {
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
  },
  historyPast: [],
  historyFuture: [],
  setLoading: (loading) => set({ loading }),
  setPathMeta: (meta) => set(meta),
  setComponents: (components) => set({ components }),
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  setCanvas: (canvas) => set((state) => ({ canvas: { ...state.canvas, ...canvas } })),
  setGraphWithHistory: (nodes, edges) =>
    set((state) => ({
      historyPast: [...state.historyPast, { nodes: state.nodes, edges: state.edges }].slice(-100),
      historyFuture: [],
      nodes,
      edges,
    })),
  undo: () =>
    set((state) => {
      if (!state.historyPast.length) return state
      const previous = state.historyPast[state.historyPast.length - 1]
      return {
        ...state,
        historyPast: state.historyPast.slice(0, -1),
        historyFuture: [{ nodes: state.nodes, edges: state.edges }, ...state.historyFuture].slice(0, 100),
        nodes: previous.nodes,
        edges: previous.edges,
      }
    }),
  redo: () =>
    set((state) => {
      if (!state.historyFuture.length) return state
      const next = state.historyFuture[0]
      return {
        ...state,
        historyPast: [...state.historyPast, { nodes: state.nodes, edges: state.edges }].slice(-100),
        historyFuture: state.historyFuture.slice(1),
        nodes: next.nodes,
        edges: next.edges,
      }
    }),
  selectNode: (nodeId) => set({ selectedNodeId: nodeId, selectedEdgeId: null }),
  selectEdge: (edgeId) => set({ selectedEdgeId: edgeId, selectedNodeId: null }),
}))
