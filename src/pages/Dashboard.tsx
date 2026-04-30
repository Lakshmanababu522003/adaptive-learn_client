import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { learningPathApi } from '@/services/mockApi/learningPathApi'
import { Plus, Play, Edit3, BookOpen, Clock, Activity, Layout, LogOut, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
import { notify } from '@/utils/toast'

export const Dashboard = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [creating, setCreating] = useState(false)
  const [paths, setPaths] = useState<Array<{ id: string; name: string; status: 'draft' | 'published' }>>([])
  const [page, setPage] = useState(1)
  const [pageSize] = useState(6)
  const [totalCount, setTotalCount] = useState(0)
  const [totalPages, setTotalPages] = useState(1)

  const handleLogout = () => {
    localStorage.removeItem('isAuth')
    notify.info('Logged out successfully.')
    navigate('/login')
  }

  const loadPaths = async (nextPage = page) => {
    try {
      const response = await learningPathApi.listLearningPaths(nextPage, pageSize)
      setPaths(response.items.map((item) => ({ id: item.id, name: item.name, status: item.status })))
      setTotalCount(response.totalCount)
      setTotalPages(Math.max(response.totalPages, 1))
      setPage(response.page)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load learning paths.'
      notify.error(message)
    }
  }

  useEffect(() => {
    void loadPaths(page)
  }, [page])

  const handleCreate = async (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim() || creating) {
      if (!name.trim()) {
        notify.error('Path name is required.')
      }
      return
    }
    setCreating(true)
    try {
      const created = await learningPathApi.createLearningPath(name.trim())
      notify.success('Learning path created successfully.')
      setCreating(false)
      await loadPaths(1)
      navigate(`/builder/${created.id}`)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create learning path.'
      notify.error(message)
      setCreating(false)
    }
  }

  return (
    <div className="dashboard-edu-bg relative min-h-screen overflow-hidden p-8">
      <div className="pattern-animated absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <header className="mb-10 flex flex-wrap items-end justify-between gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-xl backdrop-blur">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="rounded-xl bg-blue-600 p-2 shadow-lg shadow-blue-200">
                <Layout className="text-white" size={24} />
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Adaptive Learning Path Builder</h1>
            </div>
            <p className="text-slate-500 font-medium">Design and manage intelligent, branching learning experiences.</p>
            <div className="mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-700">
              <Sparkles size={12} />
              Professional Admin Workspace
            </div>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-5 py-2.5 text-sm font-bold text-red-600 hover:bg-red-100 transition-all shadow-sm"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-8">
          <section>
            <div className="mb-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Paths</p>
                <p className="mt-1 text-2xl font-black text-slate-800">{totalCount}</p>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Published</p>
                <p className="mt-1 text-2xl font-black text-emerald-600">{paths.filter((path) => path.status === 'published').length}</p>
              </div>
              <div className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur">
                <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Drafts</p>
                <p className="mt-1 text-2xl font-black text-amber-600">{paths.filter((path) => path.status === 'draft').length}</p>
              </div>
            </div>

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500">Your Learning Paths</h2>
              <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-600">{totalCount} Total</span>
            </div>

            <div className="grid gap-4">
              {paths.map((path) => (
                <div
                  key={path.id}
                  className="group flex items-center justify-between rounded-2xl border border-white/80 bg-white/85 p-5 shadow-sm backdrop-blur transition-all hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${path.status === 'published' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{path.name}</h3>
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${
                          path.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {path.status}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-4 text-xs font-medium text-slate-400">
                        <div className="flex items-center gap-1">
                          <Activity size={12} />
                          <span>8 nodes</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          <span>Last edited 2h ago</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all"
                      onClick={() => navigate(`/builder/${path.id}`)}
                    >
                      <Edit3 size={14} />
                      Edit
                    </button>
                    <button
                      type="button"
                      className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
                      onClick={() => navigate(`/builder/${path.id}`)}
                    >
                      <Play size={14} />
                      Run
                    </button>
                  </div>
                </div>
              ))}
              
              {paths.length === 0 && (
                <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-white/80 py-12 text-center backdrop-blur">
                  <div className="bg-slate-100 p-4 rounded-full mb-4">
                    <Layout size={32} className="text-slate-300" />
                  </div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">No paths created yet</p>
                  <p className="text-xs text-slate-400 mt-1">Start by creating your first adaptive learning flow.</p>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Page {page} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                  disabled={page === 1}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={page >= totalPages}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </section>

          <aside>
            <div className="sticky top-8">
              <div className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-sm backdrop-blur">
                <h2 className="mb-4 text-sm font-bold uppercase tracking-tight text-slate-800">Create New Path</h2>
                <form onSubmit={handleCreate} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase text-slate-500 tracking-wider">Path Name</label>
                    <input
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                      placeholder="e.g. SAT Math Prep"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={creating || !name.trim()}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 disabled:opacity-30 shadow-lg shadow-slate-200"
                  >
                    <Plus size={18} />
                    {creating ? 'Creating...' : 'Create Path'}
                  </button>
                </form>
              </div>

            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
