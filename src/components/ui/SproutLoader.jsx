import { LoaderCircle } from 'lucide-react'

export default function SproutLoader({
  label = 'Sending measurements to the prediction service',
  detail = 'A crop appears here only after Flask returns one.',
}) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center" role="status">
      <LoaderCircle className="size-6 animate-spin text-leaf" aria-hidden="true" />
      <p className="mt-4 font-medium text-canopy">{label}</p>
      <p className="mt-1 max-w-xs text-sm leading-relaxed text-soil">{detail}</p>
    </div>
  )
}
