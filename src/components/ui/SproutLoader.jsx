import { Leaf } from 'lucide-react'

export default function SproutLoader({
  label = 'Sending measurements to the prediction service',
  detail = 'A crop appears here only after Flask returns one.',
}) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center" role="status">
      <div className="relative mb-5 h-20 w-16" aria-hidden="true">
        <div className="absolute bottom-2 left-1/2 h-12 w-[3px] -translate-x-1/2">
          <span className="animate-stem block h-full w-full rounded-full bg-leaf" />
        </div>
        <Leaf className="absolute top-2 left-0 size-7 -rotate-45 text-sprout" />
        <Leaf className="absolute top-4 right-0 size-7 rotate-[138deg] text-leaf" />
      </div>
      <p className="font-medium text-canopy">{label}</p>
      <p className="mt-1 max-w-xs text-sm leading-relaxed text-soil">{detail}</p>
    </div>
  )
}
