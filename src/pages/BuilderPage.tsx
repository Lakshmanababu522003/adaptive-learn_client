import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ReactFlowProvider } from '@xyflow/react'
import { ComponentList } from '@/components/sidebar/ComponentList'
import { FlowCanvas } from '@/components/canvas/FlowCanvas'
import { NodeProperties } from '@/components/properties/NodeProperties'
import { EdgeProperties } from '@/components/properties/EdgeProperties'
import { useBuilder } from '@/hooks/useBuilder'
import { notify } from '@/utils/toast'
import { 
  ChevronLeft, 
  Save, 
  Send, 
  Settings2, 
  Activity,
  CheckCircle2,
  Clock,
  Search,
  Maximize2,
  ZoomIn,
  ZoomOut
} from 'lucide-react'

export const BuilderPage = () => {
  const navigate = useNavigate()
  const { id = 'lp-demo-1' } = useParams()
  const [connectMode, setConnectMode] = useState(true)
  
  const {
    loadInitialData,
    loading,
    pathName,
    setPathMeta,
    selectedNodeId,
    selectedEdgeId,
    nodes,
    edges,
    upsertNode,
    upsertEdge,
    commitGraph,
    canUndo,
    canRedo,
    savePath,
    status,
    canvas
  } = useBuilder()

  useEffect(() => {
    void loadInitialData(id).catch((error) => {
      const message = error instanceof Error ? error.message : 'Failed to load builder data.'
      notify.error(message)
    })
  }, [id, loadInitialData])

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId]
  )
  const selectedEdge = useMemo(
    () => edges.find((edge) => edge.id === selectedEdgeId) ?? null,
    [edges, selectedEdgeId]
  )

  const handleSave = async (publish = false) => {
    try {
      await savePath(publish)
      notify.success(`${publish ? 'Published' : 'Saved draft'} successfully.`)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Save failed'
      notify.error(message)
    }
  }

  const totalDuration = useMemo(() => 
    nodes.reduce((sum, node) => sum + (node.data.duration || 0), 0)
  , [nodes])

  if (loading) return (
    <div className="grid h-screen place-items-center bg-slate-50">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Initializing Builder...</p>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen flex-col bg-white">
      <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-50 transition-all"
          >
            <ChevronLeft size={20} className="text-slate-500 group-hover:text-slate-900" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-slate-900">{pathName}</h1>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {status}
              </span>
            </div>
            <div className="flex items-center gap-3 mt-0.5">
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                <Activity size={12} />
                <span>{nodes.length} Steps</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                <Clock size={12} />
                <span>{totalDuration} Total Minutes</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-xl bg-slate-100 p-1 mr-4">
            <button className="rounded-lg bg-black px-4 py-1.5 text-xs font-bold text-white shadow-sm transition-all">
              Builder
            </button>
            <button className="flex items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-all">
              <Activity size={14} />
              Preview
            </button>
          </div>

          <div className="h-6 w-px bg-slate-200 mr-2" />

          <button 
            className="flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all" 
            onClick={() => void handleSave(false)}
          >
            <Save size={14} />
            Save Draft
          </button>
          <button
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            onClick={() => void handleSave(true)}
          >
            <Send size={14} />
            Publish
          </button>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-[300px_1fr_340px] overflow-hidden">
        <aside className="h-full overflow-y-auto border-r border-slate-100 bg-white panel-scrollbar">
          <ComponentList />
        </aside>

        <section className="relative flex flex-col bg-slate-50">
          <div className="absolute right-6 top-6 z-10 flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl bg-white/80 backdrop-blur-md p-1 shadow-2xl border border-white">
              <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-all">
                <ZoomOut size={16} />
              </button>
              <span className="text-[11px] font-bold text-slate-600 px-2 min-w-[40px] text-center">
                  {Math.round(canvas.zoom * 100)}%
                </span>
              <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-all">
                <ZoomIn size={16} />
              </button>
              <div className="h-4 w-px bg-slate-200 mx-1" />
              <button className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 transition-all">
                <Maximize2 size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-white/80 backdrop-blur-md p-2 shadow-2xl border border-white">
              <label htmlFor="connectMode" className="text-[11px] font-bold uppercase tracking-wider text-slate-500 ml-1">
                Connect
              </label>
              <button
                id="connectMode"
                onClick={() => setConnectMode(!connectMode)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus:outline-none ${
                  connectMode ? 'bg-blue-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className="inline-block h-3 w-3 transform rounded-full bg-white transition-transform"
                  style={{ transform: connectMode ? 'translateX(20px)' : 'translateX(4px)' }}
                />
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden">
            <ReactFlowProvider>
              <FlowCanvas connectMode={connectMode} />
            </ReactFlowProvider>
          </div>
        </section>

        <aside className="h-full flex flex-col border-l border-slate-100 bg-white overflow-y-auto panel-scrollbar">
          <div className="flex-1 p-6">
            <div className="mb-6 flex items-center gap-2 text-slate-800">
              <Settings2 size={18} />
              <h3 className="text-sm font-bold uppercase tracking-tight">Properties</h3>
            </div>

            {selectedNode ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="mb-6 rounded-2xl bg-blue-50 p-4 border border-blue-100">
                  <div className="flex items-center gap-2 mb-1">
                    <CheckCircle2 size={14} className="text-blue-600" />
                    <p className="text-[11px] font-bold uppercase text-blue-700 tracking-wider">Node Selected</p>
                  </div>
                  <p className="text-[11px] text-blue-600 font-medium">Configure the properties and behavior for this step.</p>
                </div>
                <NodeProperties
                  node={selectedNode}
                  onChange={upsertNode}
                  onDelete={(nodeId) => {
                    commitGraph(
                      nodes.filter((node) => node.id !== nodeId),
                      edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId)
                    )
                  }}
                />
              </div>
            ) : selectedEdge ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="mb-6 rounded-2xl bg-purple-50 p-4 border border-purple-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity size={14} className="text-purple-600" />
                    <p className="text-[11px] font-bold uppercase text-purple-700 tracking-wider">Edge Selected</p>
                  </div>
                  <p className="text-[11px] text-purple-600 font-medium">Define logic that triggers this transition.</p>
                </div>
                <EdgeProperties
                  edge={selectedEdge}
                  onChange={upsertEdge}
                  onDelete={(edgeId) =>
                    commitGraph(
                      nodes,
                      edges.filter((edge) => edge.id !== edgeId)
                    )
                  }
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="rounded-full bg-slate-50 p-4 mb-4">
                  <Settings2 size={32} className="text-slate-300" />
                </div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select an element</p>
                <p className="text-[11px] text-slate-400 mt-1">Click on a node or edge to edit its properties</p>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 p-6 bg-slate-50/50">
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-500 tracking-wider">Path Global Name</label>
                <input
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm transition-all"
                  value={pathName}
                  onChange={(event) =>
                    setPathMeta({
                      pathId: id,
                      pathName: event.target.value,
                      status: 'draft',
                    })
                  }
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
