const variants = {
  success: 'bg-green-50 text-green-800 border-green-300',
  error: 'bg-red-50 text-red-800 border-red-300',
  warning: 'bg-yellow-50 text-yellow-800 border-yellow-300',
}

function Alert({ variant = 'warning', children }) {
  return (
    <div role="alert" className={`rounded-lg border p-4 ${variants[variant]}`}>
      {children}
    </div>
  )
}

export default Alert
