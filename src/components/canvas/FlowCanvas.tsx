import { useCallback, useState } from 'react'
import {
  addEdge,
  Background,
  BackgroundVariant,
  Connection,
  Controls,
  Edge,
  MiniMap,
  Node,
  OnEdgesChange,
  OnNodesChange,
  ReactFlow,
  ReactFlowInstance,
  applyEdgeChanges,
  applyNodeChanges,
  Panel,
} from '@xyflow/react'
import { useBuilder } from '@/hooks/useBuilder'
import { BuilderNodeData, LearningComponent } from '@/types'
import { CustomNode } from './CustomNode'
import { MousePointer2, Link2, Zap } from 'lucide-react'

const nodeTypes = {
  builderNode: CustomNode,
}

interface FlowCanvasProps {
  connectMode: boolean
}

export const FlowCanvas = ({ connectMode }: FlowCanvasProps) => {
  const {
    nodes,
    edges,
    setNodes,
    commitGraph,
    selectEdge,
    selectNode,
    canvas,
    setCanvas,
  } = useBuilder()

  const onMoveEnd = useCallback(
    (_: any, viewport: any) => {
      setCanvas({
        zoom: viewport.zoom,
        offsetX: viewport.x,
        offsetY: viewport.y,
      })
    },
    [setCanvas]
  )
  const [flowInstance, setFlowInstance] = useState<ReactFlowInstance | null>(null)

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      const nextNodes = applyNodeChanges(changes, nodes)
      setNodes(nextNodes)
    },
    [nodes, setNodes]
  )

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      const nextEdges = applyEdgeChanges(changes, edges)
      commitGraph(nodes, nextEdges)
    },
    [commitGraph, edges, nodes]
  )

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return
      if (connection.source === connection.target) return
      
      const exists = edges.some(
        (edge) => edge.source === connection.source && edge.target === connection.target
      )
      if (exists) return

      const sourceNode = nodes.find((node) => node.id === connection.source)
      const sourceType = sourceNode?.data.type === 'unit' ? 'unit' : 'assessment'
      
      const nextEdge: Edge = {
        id: `edge-${Date.now()}`,
        source: connection.source,
        target: connection.target,
        type: 'smoothstep',
        animated: true,
        markerEnd: { type: 'arrowclosed', color: '#64748b' },
        style: { stroke: '#64748b', strokeWidth: 2 },
        data: {
          priority: 1,
          isDefault: false,
          conditions: {
            operator: 'AND',
            rules: [
              {
                id: `rule-${Date.now()}`,
                sourceType,
                sourceNodeId: connection.source,
                metric: sourceType === 'assessment' ? 'score' : 'completion',
                operator: 'eq',
                value: sourceType === 'assessment' ? 50 : true,
              },
            ],
          },
        },
      }

      commitGraph(nodes, addEdge(nextEdge, edges))
      selectEdge(nextEdge.id)
    },
    [commitGraph, edges, nodes, selectEdge]
  )

  const onDrop: React.DragEventHandler<HTMLDivElement> = useCallback(
    (event) => {
      event.preventDefault()
      const raw = event.dataTransfer.getData('application/json')
      if (!raw) return
      
      const component = JSON.parse(raw) as LearningComponent
      const bounds = event.currentTarget.getBoundingClientRect()
      
      const position = flowInstance
        ? flowInstance.screenToFlowPosition({ x: event.clientX, y: event.clientY })
        : { x: event.clientX - bounds.left, y: event.clientY - bounds.top }

      const newNode: Node<BuilderNodeData> = {
        id: `node-${Date.now()}`,
        type: 'builderNode',
        position,
        data: {
          componentId: component.id || `group-${Date.now()}`,
          title: component.title,
          description: component.shortDescription,
          type: component.type,
          duration: component.approximateDurationMinutes || 0,
          difficulty: 'medium',
        },
      }
      
      commitGraph([...nodes, newNode], edges)
      selectNode(newNode.id)
    },
    [commitGraph, edges, flowInstance, nodes, selectNode]
  )

  return (
    <div className="h-full w-full bg-slate-50" onDragOver={(event) => event.preventDefault()} onDrop={onDrop}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => selectNode(node.id)}
        onEdgeClick={(_, edge) => selectEdge(edge.id)}
        onInit={setFlowInstance}
        onMoveEnd={onMoveEnd}
        defaultViewport={{ x: canvas.offsetX, y: canvas.offsetY, zoom: canvas.zoom }}
        onPaneClick={() => {
          selectNode(null)
          selectEdge(null)
        }}
        fitView
        deleteKeyCode={['Delete', 'Backspace']}
        selectionOnDrag
        elementsSelectable
        nodesDraggable
        nodesConnectable={connectMode}
        snapToGrid
        snapGrid={[15, 15]}
      >
        <MiniMap 
          className="!bottom-4 !right-4 rounded-xl border-2 border-white shadow-lg overflow-hidden" 
          nodeStrokeWidth={3}
          zoomable 
          pannable 
        />
        <Controls className="!bottom-4 !left-4 !flex !flex-row !gap-1 !border-none !shadow-none bg-transparent" />
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#cbd5e1" />
        
        <Panel position="top-left" className="flex flex-col gap-2">
          <div className="flex items-center gap-2 rounded-lg bg-white p-2 shadow-sm border border-slate-200">
            <div className={`p-1.5 rounded-md ${connectMode ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
              {connectMode ? <Link2 size={16} /> : <MousePointer2 size={16} />}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 leading-none mb-1">Mode</p>
              <p className="text-xs font-bold text-slate-700">{connectMode ? 'Connection' : 'Selection'}</p>
            </div>
          </div>
        </Panel>

        <Panel position="bottom-center">
          <div className="flex items-center gap-4 rounded-full bg-slate-900/90 backdrop-blur px-4 py-2 text-white shadow-xl">
            <div className="flex items-center gap-1.5">
              <Zap size={14} className="text-yellow-400" />
              <span className="text-[11px] font-bold uppercase tracking-wider">Canvas Status</span>
            </div>
            <div className="h-4 w-px bg-white/20" />
            <span className="text-[11px] font-medium opacity-80">
              {nodes.length} Nodes • {edges.length} Edges
            </span>
          </div>
        </Panel>
      </ReactFlow>
    </div>
  )
}
