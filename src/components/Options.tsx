import { METALS, type MetalKey, type Product } from '../data';

export function Swatches({ product, value, onChange }: { product: Product; value: MetalKey; onChange: (m: MetalKey) => void }) {
  return (
    <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
      <legend className="mb-2 p-0 text-sm font-medium">
        Metal: <span className="font-normal text-muted">{METALS[value].name}</span>
      </legend>
      <div className="flex gap-1">
        {product.metals.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => onChange(m)}
            aria-pressed={m === value}
            aria-label={METALS[m].name}
            title={METALS[m].name}
            className={`size-11 rounded-full border-2 p-1 ${m === value ? 'border-ink' : 'border-transparent hover:border-hair'}`}
          >
            <span className="block size-full rounded-full border border-ink/15" style={{ background: METALS[m].base }} />
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Pills({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
      <legend className="mb-2 p-0 text-sm font-medium">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            aria-pressed={o === value}
            className={`h-11 min-w-11 rounded-full border px-3 text-sm font-medium transition-colors ${
              o === value ? 'border-ink bg-ink text-canvas' : 'border-line hover:bg-soft'
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Generic toggle chip used by the filter bar. */
export function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${on ? 'border-ink bg-ink text-canvas' : 'border-line hover:bg-soft'}`}
    >
      {children}
    </button>
  );
}
