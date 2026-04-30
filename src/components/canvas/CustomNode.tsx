import { Handle, NodeProps, Position } from '@xyflow/react'
import { BuilderNodeData } from '@/types'
import { BookOpen, PlayCircle, CheckCircle2, FlaskConical, Hash, Layout } from 'lucide-react'

const iconByType: Record<BuilderNodeData['type'], React.ReactNode> = {
  start: <PlayCircle className="text-emerald-500" size={16} />,
  end: <CheckCircle2 className="text-slate-500" size={16} />,
  unit: <Layout className="text-blue-500" size={16} />,
  assessment: <Layout className="text-blue-500" size={16} />,
  group: <Hash className="text-purple-500" size={16} />,
}

const borderByType: Record<BuilderNodeData['type'], string> = {
  start: 'border-emerald-500 bg-white',
  end: 'border-slate-400 bg-white',
  unit: 'border-blue-500 bg-white',
  assessment: 'border-blue-500 bg-white',
  group: 'border-purple-500 bg-white',
}

export const CustomNode = ({ data, selected }: NodeProps<BuilderNodeData>) => {
  const isGroup = data.type === 'group'
  const isStart = data.type === 'start'
  const isEnd = data.type === 'end'
  
  return (
    <div
      className={`min-w-[240px] rounded-xl border-2 px-4 py-3 shadow-sm transition-all duration-200 ${
        selected 
          ? 'ring-4 ring-blue-500/10 z-50' 
          : `hover:shadow-md ${borderByType[data.type]}`
      } ${selected ? 'border-blue-600' : ''}`}
    >
      {!isStart && (
        <Handle 
          type="target" 
          position={Position.Top} 
          className="!h-2 !w-2 !border-2 !border-white !bg-slate-300" 
        />
      )}
      
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg ${
              isGroup ? 'bg-purple-50' : 
              isStart ? 'bg-emerald-50' :
              isEnd ? 'bg-slate-50' : 'bg-blue-50'
            }`}>
              {iconByType[data.type]}
            </div>
            <p className="text-[13px] font-bold text-slate-800 truncate max-w-[150px]">
              {data.title}
            </p>
          </div>
          {isGroup && (
            <span className="text-[9px] font-bold uppercase text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded tracking-widest">
              Group
            </span>
          )}
        </div>
        
        <div className="mt-0.5 flex items-center gap-3">
          {!isStart && !isEnd && (
            <>
              <p className="text-[10px] font-bold text-slate-400">
                {data.metadata?.assessment?.questions || 22} questions • {data.duration || 35} minutes
              </p>
              {isGroup && (
                <p className="text-[10px] text-slate-400 font-medium italic">
                  Adaptive based on Module 1 performance
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {!isEnd && (
        <Handle 
          type="source" 
          position={Position.Bottom} 
          className="!h-2 !w-2 !border-2 !border-white !bg-slate-300" 
        />
      )}
    </div>
  )
}
