export const bookingTimezone = import.meta.env?.VITE_BOOKING_TIMEZONE || 'Asia/Kolkata'

const comparableTime = value => {
  const match = /^(\d{1,2}):([0-5]\d)\s?(AM|PM)$/i.exec(String(value).replace(/\s+/g, ' '))
  return match ? `${match[1].padStart(2, '0')}:${match[2]} ${match[3].toUpperCase()}` : String(value).toUpperCase()
}

export const getAvailableDays = (doctor, now = new Date(), timezone = bookingTimezone) => {
  if (!doctor) return []
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(now).map(part => [part.type, Number(part.value)]))
  const clinicNow = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute)
  return Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day + offset))
    const key = `${date.getUTCDate()}_${date.getUTCMonth() + 1}_${date.getUTCFullYear()}`
    const booked = (doctor.slots_booked?.[key] || []).map(comparableTime)
    const times = []
    for (let hour = 10; hour < 21; hour++) {
      for (const minute of [0, 30]) {
        const time = `${String(hour % 12 || 12).padStart(2, '0')}:${String(minute).padStart(2, '0')} ${hour >= 12 ? 'PM' : 'AM'}`
        const slot = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), hour, minute)
        if (slot > clinicNow + 60 * 60 * 1000 && !booked.includes(time)) times.push(time)
      }
    }
    return { date, key, times }
  })
}
