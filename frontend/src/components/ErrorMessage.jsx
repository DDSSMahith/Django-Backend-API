import { AlertCircle, X } from 'lucide-react'

function ErrorMessage({ message, onDismiss }) {
  if (!message) return null

  return (
    <div className="rounded-lg bg-red-50 p-4 mb-4">
      <div className="flex items-start">
        <AlertCircle className="h-5 w-5 text-red-400 mt-0.5 flex-shrink-0" />
        <div className="ml-3 flex-1">
          <p className="text-sm text-red-800">{message}</p>
        </div>
        {onDismiss && (
          <button 
            onClick={onDismiss}
            className="ml-3 flex-shrink-0 text-red-400 hover:text-red-500"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  )
}

export default ErrorMessage
