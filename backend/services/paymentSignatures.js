import crypto from 'node:crypto'

export const validHmac = (payload, signature, secret) => {
    if (typeof signature !== 'string' || !/^[0-9a-f]{64}$/i.test(signature) || !secret) return false
    const expected = crypto.createHmac('sha256', secret).update(payload).digest()
    return crypto.timingSafeEqual(expected, Buffer.from(signature, 'hex'))
}
