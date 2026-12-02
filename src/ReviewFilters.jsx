import { LEVELS } from './useReviewFilters'

// The Subject / Course / Professor / Chapter menus for useReviewFilters (see there)
export function ReviewFilters({ filters, selectClass = '', labelClass = '', buttonClass = '' }) {
  if (filters.total === 0) return null
  return (
    <div className="flex flex-wrap items-end gap-2" role="group" aria-label="Filter the list">
      {LEVELS.map(([key, label, every], level) => (
        <label key={key} className={`flex min-w-[9rem] flex-1 flex-col gap-1 text-xs font-bold ${labelClass}`}>
          {label}
          <select value={filters.picked[key]} onChange={(e) => filters.set(key, e.target.value)} className={selectClass}>
            <option value="">{every}</option>
            {filters.options[level].map(([name, n]) => <option key={name} value={name}>{name} ({n})</option>)}
          </select>
        </label>
      ))}
      <p className={`pb-2 text-xs ${labelClass}`}>
        {filters.shown.length} of {filters.total}
        {filters.active && <button type="button" onClick={filters.clear} className={`ml-2 font-bold underline ${buttonClass}`}>Clear</button>}
      </p>
    </div>
  )
}
