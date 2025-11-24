export function nextSortValue(sortingMode: boolean | null): boolean | null {
  if (sortingMode === null) {
    return true
  } else if (sortingMode) {
    return false
  } else {
    return null
  }
}
