export const bookingTimezone = process.env.BOOKING_TIMEZONE || 'Asia/Kolkata'

const calendarMinutes = (year, month, day, hour, minute) => Date.UTC(year, month - 1, day, hour, minute) / 60000

export const normalizeBookingTime = value => {
    const match = /^(\d{1,2}):([0-5]\d)\s?(AM|PM)$/i.exec(value || '')
    return match ? `${match[1].padStart(2, '0')}:${match[2]} ${match[3].toUpperCase()}` : null
}

export const bookingTimeAliases = canonical => {
    const [clock, meridian] = canonical.split(' ')
    const unpadded = `${Number(clock.split(':')[0])}:${clock.split(':')[1]}`
    return [...new Set([canonical, canonical.toLowerCase(), `${clock}\u202f${meridian}`, `${clock}\u202f${meridian.toLowerCase()}`, `${unpadded} ${meridian}`, `${unpadded} ${meridian.toLowerCase()}`])]
}

export const validateBookingSlot = (slotDate, slotTime, now = new Date(), timezone = bookingTimezone) => {
    const dateMatch = /^(\d{1,2})_(\d{1,2})_(\d{4})$/.exec(slotDate || '')
    const timeMatch = /^(\d{1,2}):([0-5]\d)\s?(AM|PM)$/i.exec(slotTime || '')
    if (!dateMatch || !timeMatch) return false

    const [, dayText, monthText, yearText] = dateMatch
    const day = Number(dayText), month = Number(monthText), year = Number(yearText)
    const date = new Date(Date.UTC(year, month - 1, day))
    if (date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) return false

    const hour12 = Number(timeMatch[1]), minute = Number(timeMatch[2])
    if (hour12 < 1 || hour12 > 12 || ![0, 30].includes(minute)) return false
    const hour = (hour12 % 12) + (timeMatch[3].toUpperCase() === 'PM' ? 12 : 0)
    if (hour < 10 || hour >= 21) return false

    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
        timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(now).map(part => [part.type, Number(part.value)]))
    const dayOffset = (calendarMinutes(year, month, day, 0, 0) - calendarMinutes(parts.year, parts.month, parts.day, 0, 0)) / (24 * 60)
    const minutesAhead = calendarMinutes(year, month, day, hour, minute) - calendarMinutes(parts.year, parts.month, parts.day, parts.hour, parts.minute)
    return dayOffset >= 0 && dayOffset < 7 && minutesAhead > 60
}
