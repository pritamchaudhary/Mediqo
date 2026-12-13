import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import { validHmac } from '../services/paymentSignatures.js'

test('accepts an authentic payment signature and rejects altered data', () => {
  const signature = crypto.createHmac('sha256', 'secret').update('order_123|pay_456').digest('hex')
  assert.equal(validHmac('order_123|pay_456', signature, 'secret'), true)
  assert.equal(validHmac('order_123|pay_789', signature, 'secret'), false)
  assert.equal(validHmac('order_123|pay_456', 'bad', 'secret'), false)
})
