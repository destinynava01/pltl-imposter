import { useState } from 'react'

// Subject → course → professor → chapter filters for a review list (the same component on every multi-subject
// review page). Each menu narrows the next, and each option shows how many items it has.
// placeOf(item) returns the item's place, or a list of places (an item in several chapters matches any of them):
// { subject, course, professor, chapter }.
export const LEVELS = [
  ['subject', 'Subject', 'Every subject'],
  ['course', 'Course', 'Every course'],
  ['professor', 'Professor', 'Every professor'],
  ['chapter', 'Chapter', 'Every chapter'],
]
const NONE = { subject: '', course: '', professor: '', chapter: '' }

export function useReviewFilters(items, placeOf) {
  const [picked, setPicked] = useState(NONE)
  const rows = (items ?? []).map((item) => {
    const place = placeOf(item)
    return { item, places: (Array.isArray(place) ? place : [place]).filter(Boolean) }
  })
  // Does a place match every pick above level `upTo`?
  const fits = (place, upTo) => LEVELS.slice(0, upTo).every(([key]) => !picked[key] || place[key] === picked[key])

  // The options for each menu, given the picks above it, with how many items each has
  const options = LEVELS.map(([key], level) => {
    const counts = new Map()
    for (const { places } of rows) {
      const values = new Set(places.filter((pl) => fits(pl, level) && pl[key]).map((pl) => pl[key]))
      for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1)
    }
    return [...counts].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }))
  })
  const shown = rows.filter(({ places }) => places.some((pl) => fits(pl, LEVELS.length)) || (!places.length && !Object.values(picked).some(Boolean)))
    .map(({ item }) => item)
  // Picking a level clears the ones below it
  const set = (key, value) => {
    const at = LEVELS.findIndex(([k]) => k === key)
    const next = { ...picked, [key]: value }
    for (const [k] of LEVELS.slice(at + 1)) next[k] = ''
    setPicked(next)
  }
  return { picked, set, options, shown, total: rows.length, active: Object.values(picked).some(Boolean), clear: () => setPicked(NONE) }
}
