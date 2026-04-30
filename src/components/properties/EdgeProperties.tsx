import { useBuilder } from '@/hooks/useBuilder'
import { ConditionMetric, ConditionOperator, EdgeConditions, ConditionRule } from '@/types'
import { Trash2, Plus, X } from 'lucide-react'

interface EdgePropertiesProps {
  edge: any // Edge from @xyflow/react
  onChange: (edge: any) => void
  onDelete: (edgeId: string) => void
}

export const EdgeProperties = ({ edge, onChange, onDelete }: EdgePropertiesProps) => {
  const { nodes } = useBuilder()
  const conditions = (edge.data?.conditions as EdgeConditions) || { operator: 'AND', rules: [] }

  const updateConditions = (updates: Partial<EdgeConditions>) => {
    const nextConditions = { ...conditions, ...updates }
    
    // Generate label based on rules
    let label = ''
    if (nextConditions.rules.length > 0) {
      const rule = nextConditions.rules[0]
      label = `${rule.metric} ${rule.operator} ${rule.value}${rule.metric === 'score' ? '%' : ''}`
      if (nextConditions.rules.length > 1) {
        label += ` + ${nextConditions.rules.length - 1} more`
      }
    }

    onChange({
      ...edge,
      label,
      data: { ...edge.data, conditions: nextConditions },
    })
  }

  const addRule = () => {
    const sourceNode = nodes.find(n => n.id === edge.source)
    const sourceType = sourceNode?.data.type === 'unit' ? 'unit' : 'assessment'
    
    const newRule: ConditionRule = {
      id: `rule-${Date.now()}`,
      sourceType,
      sourceNodeId: edge.source,
      metric: sourceType === 'assessment' ? 'score' : 'completion',
      operator: 'lt',
      value: sourceType === 'assessment' ? 50 : true,
    }
    updateConditions({ rules: [...conditions.rules, newRule] })
  }

  const removeRule = (ruleId: string) => {
    updateConditions({ rules: conditions.rules.filter(r => r.id !== ruleId) })
  }

  const updateRule = (ruleId: string, updates: Partial<ConditionRule>) => {
    updateConditions({
      rules: conditions.rules.map(r => r.id === ruleId ? { ...r, ...updates } : r)
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Edge Properties</h4>
        <button
          className="flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100 transition-colors"
          type="button"
          onClick={() => onDelete(edge.id)}
        >
          <Trash2 size={12} />
          Unconnect
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h5 className="text-[11px] font-bold uppercase text-slate-500 tracking-wider">Assignment Conditions</h5>
          <button
            onClick={addRule}
            className="flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <Plus size={12} />
            Add
          </button>
        </div>

        <p className="text-[11px] text-slate-400 font-medium">
          Define when this section should be shown to learners
        </p>

        <div className="space-y-3">
          {conditions.rules.map((rule, index) => (
            <div key={rule.id} className="relative rounded-xl border border-slate-100 bg-slate-50/50 p-4 shadow-sm animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => removeRule(rule.id)}
                className="absolute right-2 top-2 text-slate-300 hover:text-slate-500 transition-colors"
              >
                <X size={14} />
              </button>
              
              <div className="space-y-3">
                <p className="text-[10px] font-bold uppercase text-slate-400">Condition {index + 1}</p>
                
                <div>
                  <label className="mb-1.5 block text-[10px] font-bold uppercase text-slate-500">Source Section</label>
                  <select
                    value={rule.sourceNodeId}
                    onChange={(e) => updateRule(rule.id, { sourceNodeId: e.target.value })}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                  >
                    {nodes.filter(n => n.id !== edge.target).map(n => (
                      <option key={n.id} value={n.id}>{n.data.title}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-[10px] font-bold uppercase text-slate-500">Operator</label>
                    <select
                      value={rule.operator}
                      onChange={(e) => updateRule(rule.id, { operator: e.target.value as ConditionOperator })}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                    >
                      <option value="eq">Equals (==)</option>
                      <option value="lt">Less than (&lt;)</option>
                      <option value="lte">Less than or equal (&lt;=)</option>
                      <option value="gt">Greater than (&gt;)</option>
                      <option value="gte">Greater than or equal (&gt;=)</option>
                      <option value="between">Between</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10px] font-bold uppercase text-slate-500">Threshold</label>
                    <div className="relative">
                      <input
                        type="number"
                        value={rule.value as number}
                        onChange={(e) => updateRule(rule.id, { value: Number(e.target.value) })}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs focus:border-blue-500 focus:outline-none"
                      />
                      {rule.metric === 'score' && (
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">%</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-blue-50/50 p-2 border border-blue-100">
                  <p className="text-[10px] font-bold text-blue-600">
                    Show if {rule.metric} {rule.operator === 'eq' ? 'is' : rule.operator} {rule.value}{rule.metric === 'score' ? '%' : ''}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {conditions.rules.length > 1 && (
          <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3">
            <label className="text-[11px] font-bold uppercase text-slate-500">Rule Logic</label>
            <div className="flex gap-2">
              {['AND', 'OR'].map((op) => (
                <button
                  key={op}
                  onClick={() => updateConditions({ operator: op as 'AND' | 'OR' })}
                  className={`rounded-md px-3 py-1 text-[10px] font-bold transition-all ${
                    conditions.operator === op
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-500 border border-slate-200'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
