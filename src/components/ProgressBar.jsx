export default function ProgressBar({ value }) {
  const color =
    value === 100 ? 'bg-green-500' :
    value >= 50   ? 'bg-yellow-400' :
    value > 0     ? 'bg-blue-500'   : 'bg-gray-300'

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
      <div
        className={`${color} h-2.5 rounded-full transition-all duration-500`}
        style={{ width: `${value}%` }}
      />
    </div>
  )
}
