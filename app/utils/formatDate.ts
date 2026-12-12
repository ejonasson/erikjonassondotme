const formatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' })

// Post dates are plain YYYY-MM-DD strings. Pin them to UTC so the build and the browser agree.
export function formatDate(date: string) {
  return formatter.format(new Date(`${date}T00:00:00Z`))
}
