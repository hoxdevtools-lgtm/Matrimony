import { useApp } from '../context/AppContext'
import { SparkleIcon } from './Icons'

export default function Toast() {
  const { toast } = useApp()
  if (!toast) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
      <div className="toast-in flex items-center gap-2.5 rounded-full bg-brand-800 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-brand-900/30">
        <SparkleIcon className="w-4 h-4 text-rating" />
        {toast}
      </div>
    </div>
  )
}
