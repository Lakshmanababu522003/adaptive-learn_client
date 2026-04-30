import { useEffect, useMemo, useState } from 'react'
import { useBuilder } from '@/hooks/useBuilder'
import { componentsApi } from '@/services/mockApi/componentsApi'
import { Search, BookOpen, Microscope, PenTool, Layout, Plus, Info, ChevronLeft, ChevronRight, Hash, Clock } from 'lucide-react'
import { LearningComponent } from '@/types'

export const ComponentList = () => {
  const { nodes, edges } = useBuilder()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [pagedComponents, setPagedComponents] = useState<LearningComponent[]>([])
  const [totalCount, setTotalCount] = useState(0)
  const pageSize = 4

  useEffect(() => {
    const load = async () => {
      const res = await componentsApi.getComponents(page, pageSize)
      setPagedComponents(res.items)
      setTotalCount(res.totalCount)
    }
    load()
  }, [page])

  const filteredComponents = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return pagedComponents
    return pagedComponents.filter(
      (component) =>
        component.title.toLowerCase().includes(q) ||
        component.shortDescription.toLowerCase().includes(q) ||
        component.type.toLowerCase().includes(q)
    )
  }, [pagedComponents, search])

  const iconByTitle = (title: string) => {
    if (title.includes('Math')) return <Layout className="text-blue-500" size={16} />
    if (title.includes('Reading')) return <BookOpen className="text-purple-500" size={16} />
    if (title.includes('Science') || title.includes('Physics')) return <Microscope className="text-emerald-500" size={16} />
    if (title.includes('Writing')) return <PenTool className="text-orange-500" size={16} />
    return <Plus className="text-slate-500" size={16} />
  }

  const totalPages = Math.ceil(totalCount / pageSize)

  // Recursive hierarchy renderer
  const renderHierarchy = (nodeId: string, depth = 0, seen = new Set<string>()): JSX.Element[] => {
    if (seen.has(nodeId) || depth > 6) return []
    seen.add(nodeId)

    const node = nodes.find((n) => n.id === nodeId)
    if (!node) return []

    const outgoingEdges = edges.filter((e) => e.source === nodeId)
    const children = outgoingEdges.flatMap((e) => renderHierarchy(e.target, depth + 1, seen))

    return [
      <div key={node.id} className="space-y-1">
        <div 
          className="flex items-center gap-2 rounded-lg border border-slate-100 bg-white p-2 shadow-sm"
          style={{ marginLeft: `${depth * 12}px` }}
        >
          <div className={`h-1.5 w-1.5 rounded-full ${
            node.data.type === 'start' ? 'bg-emerald-500' :
            node.data.type === 'end' ? 'bg-slate-400' :
            node.data.type === 'group' ? 'bg-purple-500' : 'bg-blue-500'
          }`} />
          <p className="text-[11px] font-bold text-slate-700 truncate">{node.data.title}</p>
        </div>
        {children}
      </div>
    ]
  }

  const rootNodes = nodes.filter((n) => !edges.some((e) => e.target === n.id))

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Add Components</h3>
        <p className="text-[11px] text-slate-500 font-medium">Drag components to build your path</p>
      </div>

      <div className="space-y-2">
        <div
          draggable
          onDragStart={(event) => {
            const data = { type: 'unit', title: 'New Section', shortDescription: 'Add a quiz / assessment section' }
            event.dataTransfer.setData('application/json', JSON.stringify(data))
          }}
          className="group flex cursor-grab items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
        >
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
            <Layout size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800">New Section</p>
            <p className="text-[10px] text-slate-500">Add a quiz / assessment section</p>
          </div>
        </div>

        <div
          draggable
          onDragStart={(event) => {
            const data = { type: 'group', title: 'Adaptive Group', shortDescription: 'Routes based on logic' }
            event.dataTransfer.setData('application/json', JSON.stringify(data))
          }}
          className="group flex cursor-grab items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm hover:border-purple-300 hover:shadow-md transition-all"
        >
          <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
            <Hash size={18} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800">New Group</p>
            <p className="text-[10px] text-slate-500">Add a branching logic group</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
        <input
          className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
          placeholder="Search components..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1 panel-scrollbar">
        {filteredComponents.map((component) => (
          <div
            key={component.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData('application/json', JSON.stringify(component))
              event.dataTransfer.effectAllowed = 'move'
            }}
            className="group cursor-grab rounded-xl border border-slate-200 bg-white p-3 shadow-sm hover:border-blue-300 hover:shadow-md active:cursor-grabbing transition-all"
          >
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {iconByTitle(component.title)}
                <p className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                  {component.title}
                </p>
              </div>
              <span className="rounded-full bg-slate-50 px-2 py-0.5 text-[8px] font-bold uppercase text-slate-400">
                {component.type}
              </span>
            </div>
            <p className="mb-2 text-[10px] leading-relaxed text-slate-500 line-clamp-1">
              {component.shortDescription}
            </p>
            <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400">
              <Clock size={10} />
              <span>{component.approximateDurationMinutes} min</span>
            </div>
          </div>
        ))}

        <div className="flex items-center justify-between pt-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Page {page}/{totalPages}</span>
          <div className="flex gap-1">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="rounded-lg border border-slate-200 p-1 hover:bg-slate-50 disabled:opacity-30"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="rounded-lg border border-slate-200 p-1 hover:bg-slate-50 disabled:opacity-30"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 pt-4 flex-1 overflow-hidden flex flex-col">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">Hierarchy Level</h4>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 panel-scrollbar">
          {rootNodes.length > 0 ? (
            rootNodes.map((root) => renderHierarchy(root.id))
          ) : (
            <p className="text-[10px] text-slate-400 italic">Connect nodes to see hierarchy</p>
          )}
        </div>
      </div>
    </div>
  )
}
