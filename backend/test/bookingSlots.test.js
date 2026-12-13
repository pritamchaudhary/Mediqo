import test from 'node:test'
import assert from 'node:assert/strict'
import { bookingTimeAliases, normalizeBookingTime, validateBookingSlot } from '../services/bookingSlots.js'

const now = new Date('2026-12-14T06:00:00.000Z') // 11:30 in Asia/Kolkata

test('accepts a future half-hour clinic slot', () => {
    assert.equal(validateBookingSlot('14_12_2026', '01:00 PM', now, 'Asia/Kolkata'), true)
    assert.equal(validateBookingSlot('15_12_2026', '10:00 AM', now, 'Asia/Kolkata'), true)
})

test('rejects past, malformed, out-of-hours, and distant slots', () => {
    for (const [date, time] of [
        ['14_12_2026', '12:00 PM'], ['13_12_2026', '04:00 PM'],
        ['31_02_2026', '10:00 AM'], ['15_12_2026', '09:30 AM'],
        ['15_12_2026', '10:15 AM'], ['21_12_2026', '10:00 AM']
    ]) assert.equal(validateBookingSlot(date, time, now, 'Asia/Kolkata'), false, `${date} ${time}`)
})

test('normalizes client time and recognizes common legacy spellings', () => {
    assert.equal(normalizeBookingTime('1:00 pm'), '01:00 PM')
    const aliases = bookingTimeAliases('01:00 PM')
    assert.ok(aliases.includes('01:00 pm'))
    assert.ok(aliases.includes('1:00 PM'))
})
