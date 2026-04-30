import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Node } from '@xyflow/react'
import { BuilderNodeData } from '@/types'
import { Trash2, Plus, X } from 'lucide-react'

interface NodePropertiesProps {
  node: Node<BuilderNodeData>
  onChange: (node: Node<BuilderNodeData>) => void
  onDelete: (nodeId: string) => void
}

type NodeFormValues = {
  title: string
  description: string
  duration: number
  questions: number
  difficulty: 'easy' | 'medium' | 'advanced'
}

export const NodeProperties = ({ node, onChange, onDelete }: NodePropertiesProps) => {
  const { register, handleSubmit, reset, watch } = useForm<NodeFormValues>({
    defaultValues: {
      title: node.data.title,
      description: node.data.description ?? '',
      duration: node.data.duration,
      questions: node.data.metadata?.assessment?.questions ?? 0,
      difficulty: node.data.difficulty ?? 'medium',
    },
  })

  // Update form when selected node changes
  useEffect(() => {
    reset({
      title: node.data.title,
      description: node.data.description ?? '',
      duration: node.data.duration,
      questions: node.data.metadata?.assessment?.questions ?? 0,
      difficulty: node.data.difficulty ?? 'medium',
    })
  }, [node.id, node.data, reset])

  // Watch for changes and propagate to parent
  useEffect(() => {
    const subscription = watch((value) => {
      onChange({
        ...node,
        data: {
          ...node.data,
          title: value.title || '',
          description: value.description || '',
          duration: Number(value.duration || 0),
          difficulty: value.difficulty as any,
          metadata: {
            ...node.data.metadata,
            assessment: {
              ...node.data.metadata?.assessment,
              questions: Number(value.questions || 0)
            }
          }
        },
      })
    })
    return () => subscription.unsubscribe()
  }, [watch, node, onChange])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-slate-800 tracking-tight">Properties</h4>
        {node.data.type !== 'start' && node.data.type !== 'end' && (
          <button
            className="text-red-400 hover:text-red-600 transition-colors p-1"
            onClick={() => onDelete(node.id)}
            type="button"
            title="Delete node"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>
      <p className="text-[11px] text-slate-400 font-medium -mt-5 uppercase tracking-wider">Section</p>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="mb-2 block text-[11px] font-bold text-slate-800">Label</label>
          <input
            {...register('title')}
            className="w-full rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-2.5 text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
            placeholder="Math Module 2 - Easy"
          />
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-bold text-slate-800">Description</label>
          <textarea
            {...register('description')}
            className="w-full rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-2.5 text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
            rows={3}
            placeholder="Enter description"
          />
        </div>

        <div className="space-y-3">
          <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">Section Details</h5>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-2 block text-[11px] font-bold text-slate-800">Questions</label>
              <input
                type="number"
                {...register('questions')}
                className="w-full rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-2.5 text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
                placeholder="0"
              />
            </div>
            <div>
              <label className="mb-2 block text-[11px] font-bold text-slate-800">Duration (min)</label>
              <input
                type="number"
                {...register('duration')}
                className="w-full rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-2.5 text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-[11px] font-bold text-slate-800">Difficulty</label>
          <div className="relative">
            <select
              {...register('difficulty')}
              className="w-full appearance-none rounded-xl border border-slate-100 bg-slate-50/50 px-4 py-2.5 text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none transition-all text-slate-400"
            >
              <option value="" disabled>Select difficulty</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="advanced">Advanced</option>
            </select>
            <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-50">
          <div className="flex items-center justify-between">
            <h5 className="text-[11px] font-bold text-slate-800 uppercase tracking-tight">Assignment Conditions</h5>
            <button className="flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-slate-600 transition-colors">
              <Plus size={14} /> Add
            </button>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">Define when this section should be shown to learners</p>
          
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm relative group">
            <button className="absolute right-3 top-3 text-slate-300 hover:text-slate-500 transition-colors">
              <X size={14} />
            </button>
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-4">Condition 1</p>
            
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-[10px] font-bold text-slate-800 uppercase">Source Section</label>
                <div className="relative">
                  <select className="w-full appearance-none rounded-xl border border-slate-50 bg-slate-50/50 px-4 py-2 text-xs font-medium text-slate-600 focus:outline-none">
                    <option>Math Module 1</option>
                  </select>
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-2 block text-[10px] font-bold text-slate-800 uppercase">Operator</label>
                  <div className="relative">
                    <select className="w-full appearance-none rounded-xl border border-slate-50 bg-slate-50/50 px-4 py-2 text-xs font-medium text-slate-600 focus:outline-none">
                      <option>Less than (&lt;)</option>
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-[10px] font-bold text-slate-800 uppercase">Threshold</label>
                  <div className="relative">
                    <input className="w-full rounded-xl border border-slate-50 bg-slate-50/50 px-4 py-2 text-xs font-medium text-slate-600 focus:outline-none" defaultValue="50" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-300">%</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-blue-50/50 p-2 border border-blue-50">
                <p className="text-[10px] font-bold text-blue-500">Show if score &lt; 50%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Parent Group</p>
          <p className="text-[11px] font-bold text-slate-800">Math Module 2</p>
          <p className="text-[10px] text-slate-400 font-medium">This section belongs to a group</p>
        </div>
      </form>
    </div>
  )
}
