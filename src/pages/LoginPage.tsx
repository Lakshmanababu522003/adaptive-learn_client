import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Layout, Lock, Mail, ArrowRight, ShieldCheck, Sparkles, GraduationCap, Workflow } from 'lucide-react'
import { notify } from '@/utils/toast'

export const LoginPage = () => {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      password: '',
    }
  })

  const onSubmit = async (data: any) => {
    setIsLoading(true)
    setError('')
    
    // Simulate API call
    setTimeout(() => {
      if ((data.email === 'admin@example.com' || data.email === 'admin') && data.password === 'admin123') {
        localStorage.setItem('isAuth', 'true')
        notify.success('Login successful. Welcome back, Admin.')
        navigate('/')
      } else {
        const message = 'Invalid credentials. Try admin / admin123'
        setError(message)
        notify.error(message)
        setIsLoading(false)
      }
    }, 1000)
  }

  return (
    <div className="dashboard-edu-bg relative min-h-screen overflow-hidden p-6">
      <div className="pattern-animated absolute inset-0 opacity-60" />

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center gap-8">
        <section className="hidden flex-1 lg:block">
          <div className="max-w-xl space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-blue-700 backdrop-blur">
              <Sparkles size={14} />
              AI Learning Platform
            </span>
            <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-900">
              Build adaptive journeys with confidence.
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              Secure admin access to design dynamic learning paths, configure branching rules,
              and launch personalized learner experiences.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div className="float-slow rounded-2xl border border-white/70 bg-white/80 p-4 text-slate-700 shadow-sm backdrop-blur">
                <GraduationCap size={20} className="text-blue-600" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wide">Curriculum</p>
              </div>
              <div className="float-slow rounded-2xl border border-white/70 bg-white/80 p-4 text-slate-700 shadow-sm backdrop-blur [animation-delay:1.4s]">
                <Workflow size={20} className="text-blue-600" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wide">Branching</p>
              </div>
              <div className="float-slow rounded-2xl border border-white/70 bg-white/80 p-4 text-slate-700 shadow-sm backdrop-blur [animation-delay:2.2s]">
                <ShieldCheck size={20} className="text-blue-600" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wide">Secure Admin</p>
              </div>
            </div>
          </div>
        </section>

        <div className="w-full max-w-[460px] animate-in fade-in zoom-in-95 duration-500">
          <div className="mb-8 text-center">
            <div className="mb-6 inline-flex items-center justify-center rounded-2xl bg-blue-600 p-3 shadow-xl shadow-blue-200">
              <Layout className="text-white" size={32} />
            </div>
            <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-900">Admin Portal</h1>
            <p className="font-medium text-slate-500">Adaptive Learning Path Builder</p>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/85 p-10 shadow-xl backdrop-blur">
            <div className="mb-8 flex items-center gap-2">
              <ShieldCheck className="text-blue-600" size={20} />
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800">Administrator Login</h2>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit, () => notify.error('Please fix validation errors before submitting.'))}
              className="space-y-6"
            >
              <div>
                <label className="mb-2 ml-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Username or Email
                </label>
                <div className="group relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-500">
                    <Mail size={18} />
                  </div>
                  <input
                    {...register('email', { required: 'Email or username is required' })}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-12 py-4 text-sm font-medium transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                    placeholder="admin@example.com"
                  />
                </div>
                {errors.email && <p className="ml-1 mt-1.5 text-[10px] font-bold text-red-500">{errors.email.message}</p>}
              </div>

              <div>
                <label className="mb-2 ml-1 block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Password
                </label>
                <div className="group relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-500">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    {...register('password', { required: 'Password is required' })}
                    className="w-full rounded-2xl border border-slate-100 bg-slate-50 px-12 py-4 text-sm font-medium transition-all focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10"
                    placeholder="••••••••"
                  />
                </div>
                {errors.password && <p className="ml-1 mt-1.5 text-[10px] font-bold text-red-500">{errors.password.message}</p>}
              </div>

              {error && (
                <div className="animate-in shake rounded-xl border border-red-100 bg-red-50 p-4 text-[11px] font-bold text-red-600 duration-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-4 text-sm font-bold text-white shadow-xl shadow-slate-300 transition-all hover:bg-slate-800 active:scale-[0.98] disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    Sign In to Dashboard
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 border-t border-slate-100 pt-8 text-center">
              <p className="text-[11px] font-medium text-slate-400">
                Protected administrator area. Unauthorized access is prohibited.
              </p>
            </div>
          </div>

          <p className="mt-8 text-center text-xs font-medium text-slate-400">
            &copy; 2026 Adaptive Learning Path Builder v1.2
          </p>
        </div>
      </div>
    </div>
  )
}
