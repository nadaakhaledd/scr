export default function FeatureField({ feature, value, error, onChange, onBlur, disabled }) {
  const Icon = feature.icon
  const id = `feature-${feature.key}`
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const suffix = feature.unit || feature.suffix

  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2.5 text-sm font-medium text-canopy">
        <span className="grid size-8 place-items-center rounded-lg bg-mist text-leaf">
          <Icon size={16} aria-hidden="true" />
        </span>
        <span>
          {feature.label}
          <span className="ml-1 font-normal text-soil">({feature.symbol})</span>
        </span>
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          name={feature.key}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck="false"
          placeholder={feature.placeholder}
          value={value}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          onChange={(event) => onChange(feature.key, event.target.value)}
          onBlur={(event) => onBlur(feature.key, event.target.value)}
          onWheel={(event) => event.currentTarget.blur()}
          className={`numeric min-h-12 w-full rounded-xl border bg-paper px-3.5 text-base text-ink outline-none transition-colors placeholder:text-soil/60 disabled:cursor-not-allowed disabled:bg-sand ${
            suffix ? 'pr-16' : ''
          } ${
            error
              ? 'border-clay focus:border-clay'
              : 'border-beige focus:border-sprout'
          }`}
        />
        {suffix ? (
          <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-soil">
            {suffix}
          </span>
        ) : null}
      </div>
      <p id={hintId} className="mt-1.5 text-sm leading-relaxed text-soil">
        {feature.hint}
      </p>
      {error ? (
        <p id={errorId} role="alert" className="mt-1 text-sm font-medium text-clay">
          {error}
        </p>
      ) : null}
    </div>
  )
}
