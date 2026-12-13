import test from 'node:test'
import assert from 'node:assert/strict'
import { fillSpecialties } from '../src/data/catalog.js'

const demos = ['A', 'B'].flatMap(speciality => Array.from({ length: 5 }, (_, index) => ({ _id: `${speciality}-${index}`, speciality, demo: true })))

test('fills each specialty to five while preserving real doctors first', () => {
  const real = [{ _id: 'real-1', speciality: 'A' }, { _id: 'real-2', speciality: 'A' }]
  const result = fillSpecialties(real, demos)
  assert.deepEqual(result.slice(0, 2), real)
  assert.equal(result.filter(doctor => doctor.speciality === 'A').length, 5)
  assert.equal(result.filter(doctor => doctor.speciality === 'B').length, 5)
  assert.equal(result.filter(doctor => doctor.speciality === 'A' && doctor.demo).length, 3)
})

test('never replaces or hides real doctors when a specialty is full', () => {
  const real = Array.from({ length: 6 }, (_, index) => ({ _id: `real-${index}`, speciality: 'A' }))
  const result = fillSpecialties(real, demos)
  assert.equal(result.filter(doctor => doctor.speciality === 'A').length, 6)
  assert.equal(result.filter(doctor => doctor.speciality === 'A' && doctor.demo).length, 0)
})
