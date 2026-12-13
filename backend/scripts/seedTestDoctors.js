import 'dotenv/config'
import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import doctorModel from '../models/doctorModel.js'

const groups = {
  'General physician': ['Arjun Mehta', 'Nisha Kapoor', 'Daniel Ross', 'Priya Shah', 'Omar Farooq'],
  Gynecologist: ['Ananya Rao', 'Sofia Mitchell', 'Kavya Menon', 'Leena Thomas', 'Maya Banerjee'],
  Dermatologist: ['Rohan Sethi', 'Aisha Khan', 'Elena Brooks', 'Dev Patel', 'Isha Verma'],
  Pediatricians: ['Meera Iyer', 'Ethan Cole', 'Sana Ali', 'Riya Nair', 'Lucas Chen'],
  Neurologist: ['Aditya Sen', 'Grace Kim', 'Sameer Gupta', 'Tara Joshi', 'Marcus Lee'],
  Gastroenterologist: ['Oliver Grant', 'Neha Batra', 'Farah Siddiqui', 'Vikram Malhotra', 'Amelia Park']
}

const uri = process.env.MONGODB_URI || ''
if (process.env.NODE_ENV === 'production' || !/^mongodb(?:\+srv)?:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?(?:\/|$)/.test(uri)) {
  throw new Error('Test doctor accounts may only be seeded into local MongoDB')
}

await mongoose.connect(`${uri.replace(/\/$/, '')}/prescripto`)
const rows = []
const imageBase = process.env.SEED_PUBLIC_API_URL || 'http://localhost:4000'
const output = path.resolve('seed-output/doctor-credentials.txt')
const priorRows = await fs.readFile(output, 'utf8').then(text => text.split('\n').slice(1).map(line => line.split('\t'))).catch(() => [])
const priorPasswords = new Map(priorRows.map(row => [row[1], row[2]]))
const formatRow = (doctor, password) => [doctor.id, doctor.email, password, doctor.name, doctor.speciality, doctor.degree, doctor.registrationNumber || '', doctor.experience, doctor.fees, doctor.available, doctor.image].join('\t')

try {
  let ordinal = 0
  for (const [speciality, names] of Object.entries(groups)) {
    for (const name of names) {
      ordinal++
      const email = `doctor${String(ordinal).padStart(2, '0')}@mediqo.test`
      const existing = await doctorModel.findOne({ email })
      if (existing) { rows.push(formatRow(existing, priorPasswords.get(email) || 'EXISTING ACCOUNT — password unchanged')); continue }
      const password = crypto.randomBytes(18).toString('base64url')
      const doctor = await doctorModel.create({
        name: `Dr. ${name}`, email, password: await bcrypt.hash(password, 12),
        image: `${imageBase}/seed-portraits/doc${((ordinal - 1) % 15) + 1}.webp`,
        speciality, degree: 'Training profile', experience: 'Training account',
        about: 'This is a synthetic training profile used to exercise the Mediqo booking workflow. It does not represent a licensed clinician.',
        available: true, fees: 400 + (ordinal % 5) * 100,
        address: { line1: 'Mediqo development clinic', line2: 'Local test environment' }, date: Date.now(), isTestProfile: true
      })
      rows.push(formatRow(doctor, password))
    }
  }
  await fs.mkdir(path.dirname(output), { recursive: true })
  await fs.writeFile(output, `ID\tEMAIL\tPASSWORD\tNAME\tSPECIALTY\tDEGREE\tREGISTRATION\tEXPERIENCE\tFEE\tAVAILABLE\tPHOTO\n${rows.join('\n')}\n`, { mode: 0o600 })
  console.log(`Created/checked ${rows.length} local training accounts. Credentials saved to ${output}`)
} finally {
  await mongoose.disconnect()
}
