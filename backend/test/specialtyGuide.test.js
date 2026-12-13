import test from 'node:test'
import assert from 'node:assert/strict'
import { parseSpecialty, suggestSpecialty } from '../services/specialtyGuide.js'

test('only supported specialties can be returned', () => {
  assert.equal(parseSpecialty(' Dermatologist '), 'Dermatologist')
  assert.equal(parseSpecialty('Cardiologist'), null)
  assert.equal(parseSpecialty('Dermatologist. Take medication'), null)
})

test('AI response is restricted to a directory specialty', async () => {
  const original = process.env.NVIDIA_API_KEY
  process.env.NVIDIA_API_KEY = 'test-key'
  try {
    const category = await suggestSpecialty('skin consultation', async (url, options) => {
      assert.equal(url, 'https://integrate.api.nvidia.com/v1/chat/completions')
      assert.equal(options.headers.Authorization, 'Bearer test-key')
      return { ok: true, json: async () => ({ choices: [{ message: { content: 'Dermatologist' } }] }) }
    })
    assert.equal(category, 'Dermatologist')
    const fallback = await suggestSpecialty('anything', async () => ({ ok: true, json: async () => ({ choices: [{ message: { content: 'Here is a diagnosis' } }] }) }))
    assert.equal(fallback, 'General physician')
  } finally {
    if (original === undefined) delete process.env.NVIDIA_API_KEY
    else process.env.NVIDIA_API_KEY = original
  }
})
