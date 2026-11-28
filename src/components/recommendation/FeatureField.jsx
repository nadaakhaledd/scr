import { cn } from 'cn'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { FEATURES } from '../../data/features'
import { useLocale } from '../../i18n/locale'

export default function FeatureField({ feature, value, error, onChange, onBlur, disabled }) {
  const { t } = useLocale()
  const id = `feature-${feature.key}`
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const label = t(`features.${feature.key}.label`)
  const unit = t(`features.${feature.key}.unit`)
  const widestUnit = FEATURES.map((item) => t(`features.${item.key}.unit`)).reduce(
    (widest, current) => (current.length > widest.length ? current : widest),
    '',
  )
  const unitSuffix = unit ? ` ${unit}` : ''
  const errorText = error
    ? t(`validation.${error}`, { label, min: feature.min, max: feature.max, unit: unitSuffix })
    : ''

  return (
    <div className="grid gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <Label htmlFor={id} className="w-fit">
            {label}
          </Label>
        </TooltipTrigger>
        <TooltipContent>{t(`features.${feature.key}.hint`)}</TooltipContent>
      </Tooltip>
      <p id={hintId} className="sr-only">
        {t(`features.${feature.key}.hint`)}
      </p>
      <div
          className={cn(
          'flex h-8 overflow-hidden rounded-lg border bg-transparent transition-colors',
          error
            ? 'border-destructive ring-3 ring-destructive/20'
            : 'border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50',
          disabled && 'pointer-events-none opacity-50',
        )}
      >
        <Input
          id={id}
          name={feature.key}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          spellCheck="false"
          placeholder={t(`features.${feature.key}.placeholder`)}
          value={value}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${hintId} ${errorId}` : hintId}
          onChange={(event) => onChange(feature.key, event.target.value)}
          onBlur={(event) => onBlur(feature.key, event.target.value)}
          onWheel={(event) => event.currentTarget.blur()}
          className="h-full rounded-none border-0 bg-transparent px-2.5 shadow-none focus-visible:border-0 focus-visible:ring-0 disabled:bg-transparent disabled:opacity-100 tabular-nums"
        />
        {unit ? (
          <span
            aria-hidden="true"
            className={cn(
              'relative flex items-center justify-center border-s px-2.5 text-sm whitespace-nowrap text-muted-foreground',
              error ? 'border-destructive' : 'border-input',
            )}
          >
            <span className="invisible">{widestUnit}</span>
            <span className="absolute inset-0 flex items-center justify-center">{unit}</span>
          </span>
        ) : null}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-destructive">
          {errorText}
        </p>
      ) : null}
    </div>
  )
}
