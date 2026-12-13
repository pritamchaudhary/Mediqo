import test from 'node:test'
import assert from 'node:assert/strict'
import { getAvailableDays } from '../src/utils/bookingTime.js'

test('shows clinic timezone slots and hides already booked times', () => {
  const now = new Date('2026-12-14T06:00:00.000Z')
  const days = getAvailableDays({ slots_booked: { '15_12_2026': ['10:00 am', '1:00 pm'] } }, now, 'Asia/Kolkata')
  assert.equal(days.length, 7)
  assert.equal(days[0].key, '14_12_2026')
  assert.equal(days[0].times[0], '01:00 PM')
  assert.equal(days[1].key, '15_12_2026')
  assert.equal(days[1].times.includes('10:00 AM'), false)
  assert.equal(days[1].times.includes('10:30 AM'), true)
  assert.equal(days[1].times.includes('01:00 PM'), false)
})
