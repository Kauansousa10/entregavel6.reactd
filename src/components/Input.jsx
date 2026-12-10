function Input({ type = 'text', value, onChange, placeholder, label }) {
  return (
    <label className="flex flex-1 flex-col gap-1 text-sm font-medium text-gray-700">
      {label}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="rounded-lg border border-gray-300 px-3 py-2 text-base font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
      />
    </label>
  )
}

export default Input
