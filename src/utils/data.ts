export function isDateBeforeCapture(
  dateTimeOriginal: string | null,
  deliveredAt: string | null,
) {
  if (!deliveredAt || !dateTimeOriginal) return false

  return new Date(deliveredAt) < new Date(dateTimeOriginal)
}
