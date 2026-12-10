function Card({ title, children }) {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
      {title && <h2 className="mb-3 text-center text-2xl font-bold capitalize text-gray-800">{title}</h2>}
      {children}
    </div>
  )
}

export default Card
