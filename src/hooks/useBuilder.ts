import { useCallback } from 'react'
import { Edge, Node } from '@xyflow/react'
import { useBuilderStore } from '@/store/builderStore'
import { componentsApi } from '@/services/mockApi/componentsApi'
import { learningPathApi } from '@/services/mockApi/learningPathApi'
import { deserializeGraph, serializeGraph, validateGraph } from '@/utils/graphUtils'
import { BuilderNodeData } from '@/types'

export const useBuilder = () => {
  const components = useBuilderStore((state) => state.components)
  const nodes = useBuilderStore((state) => state.nodes)
  const edges = useBuilderStore((state) => state.edges)
  const selectedNodeId = useBuilderStore((state) => state.selectedNodeId)
  const selectedEdgeId = useBuilderStore((state) => state.selectedEdgeId)
  const pathId = useBuilderStore((state) => state.pathId)
  const pathName = useBuilderStore((state) => state.pathName)
  const status = useBuilderStore((state) => state.status)
  const loading = useBuilderStore((state) => state.loading)
  const canvas = useBuilderStore((state) => state.canvas)
  const setLoading = useBuilderStore((state) => state.setLoading)
  const setPathMeta = useBuilderStore((state) => state.setPathMeta)
  const setComponents = useBuilderStore((state) => state.setComponents)
  const setNodes = useBuilderStore((state) => state.setNodes)
  const setEdges = useBuilderStore((state) => state.setEdges)
  const setCanvas = useBuilderStore((state) => state.setCanvas)
  const setGraphWithHistory = useBuilderStore((state) => state.setGraphWithHistory)
  const undo = useBuilderStore((state) => state.undo)
  const redo = useBuilderStore((state) => state.redo)
  const historyPast = useBuilderStore((state) => state.historyPast)
  const historyFuture = useBuilderStore((state) => state.historyFuture)
  const selectNode = useBuilderStore((state) => state.selectNode)
  const selectEdge = useBuilderStore((state) => state.selectEdge)

  const loadInitialData = useCallback(
    async (pathId: string) => {
      try {
        setLoading(true)
        const [componentsResponse, path] = await Promise.all([
          componentsApi.getComponents(),
          learningPathApi.getLearningPathById(pathId),
        ])
        const { nodes, edges, canvas: loadedCanvas } = deserializeGraph(path)
        setComponents(componentsResponse.items)
        setPathMeta({ pathId: path.id, pathName: path.name, status: path.status })
        setCanvas(loadedCanvas)
        setGraphWithHistory(nodes, edges)
      } finally {
        setLoading(false)
      }
    },
    [setComponents, setGraphWithHistory, setLoading, setPathMeta, setCanvas]
  )

  const savePath = useCallback(
    async (publish = false) => {
      const errors = validateGraph(nodes, edges)
      if (errors.length) {
        throw new Error(errors.join(' '))
      }

      const payload = serializeGraph(
        pathId,
        pathName,
        publish ? 'published' : 'draft',
        nodes,
        edges,
        canvas
      )
      const saved = await learningPathApi.saveLearningPath(payload)
      setPathMeta({ pathId: saved.id, pathName: saved.name, status: saved.status })
      return saved
    },
    [edges, nodes, pathId, pathName, setPathMeta, canvas]
  )

  const upsertNode = useCallback(
    (updated: Node<BuilderNodeData>) => {
      setNodes(nodes.map((node) => (node.id === updated.id ? updated : node)))
    },
    [nodes, setNodes]
  )

  const upsertEdge = useCallback(
    (updated: Edge) => {
      setEdges(edges.map((edge) => (edge.id === updated.id ? updated : edge)))
    },
    [edges, setEdges]
  )

  const commitGraph = useCallback(
    (nextNodes: Node<BuilderNodeData>[], nextEdges: Edge[]) => {
      setGraphWithHistory(nextNodes, nextEdges)
    },
    [setGraphWithHistory]
  )

  return {
    components,
    nodes,
    edges,
    selectedNodeId,
    selectedEdgeId,
    pathId,
    pathName,
    status,
    loading,
    setLoading,
    setPathMeta,
    setComponents,
    setNodes,
    setEdges,
    commitGraph,
    undo,
    redo,
    canUndo: historyPast.length > 0,
    canRedo: historyFuture.length > 0,
    selectNode,
    selectEdge,
    loadInitialData,
    savePath,
    upsertNode,
    upsertEdge,
    canvas,
    setCanvas,
  }
}
