import 'dotenv/config'
import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import { v2 as cloudinary } from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import { interviewDoctors } from '../data/interviewDoctors.js'

if (!process.argv.includes('--hosted')) throw new Error('Pass --hosted to explicitly target the configured hosted database')
const uri = process.env.MONGODB_URI || ''
if (!uri.startsWith('mongodb+srv://') || !['CLOUDINARY_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_SECRET_KEY'].every(key => process.env[key])) {
  throw new Error('Hosted MongoDB and Cloudinary environment settings are required')
}

cloudinary.config({ cloud_name: process.env.CLOUDINARY_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_SECRET_KEY })
const output = path.resolve('seed-output/hosted-doctor-credentials.txt')
const prior = await fs.readFile(output, 'utf8').then(text => text.split('\n').slice(1).map(line => line.split('\t'))).catch(() => [])
const priorPasswords = new Map(prior.map(row => [row[1], row[2]]))
const rows = []
const saveCredentials = async () => {
  await fs.mkdir(path.dirname(output), { recursive: true })
  await fs.writeFile(output, `ID\tEMAIL\tPASSWORD\tNAME\tSPECIALTY\tDEGREE\tREGISTRATION\tEXPERIENCE\tFEE\tAVAILABLE\tPHOTO\n${rows.join('\n')}\n`, { mode: 0o600 })
}
const formatRow = (doctor, password) => [doctor.id, doctor.email, password, doctor.name, doctor.speciality, doctor.degree, doctor.registrationNumber, doctor.experience, doctor.fees, doctor.available, doctor.image].join('\t')

await mongoose.connect(`${uri.replace(/\/$/, '')}/prescripto`)
try {
  const portraits = new Map()
  for (const index of new Set(interviewDoctors.map(doctor => doctor.imageIndex))) {
    const file = path.resolve('../frontend/src/assets', `doc${index}.webp`)
    const upload = await cloudinary.uploader.upload(file, { folder: 'mediqo/interview-doctors', public_id: `portrait-${String(index).padStart(2, '0')}`, overwrite: false, resource_type: 'image' })
    portraits.set(index, upload.secure_url)
  }
  for (const profile of interviewDoctors) {
    const existing = await doctorModel.findOne({ email: profile.email })
    if (existing && !existing.isTestProfile) throw new Error(`Email collision with a non-interview account: ${profile.email}`)
    const savedPassword = priorPasswords.get(profile.email)
    const reusedPassword = Boolean(savedPassword && !savedPassword.startsWith('EXISTING ACCOUNT'))
    const password = reusedPassword ? savedPassword : crypto.randomBytes(18).toString('base64url')
    const { imageIndex, ...details } = profile
    const image = portraits.get(imageIndex)
    const doctor = existing
      ? await doctorModel.findByIdAndUpdate(existing.id, { ...details, image, ...(!reusedPassword ? { password: await bcrypt.hash(password, 12) } : {}) }, { new: true, runValidators: true })
      : await doctorModel.create({ ...details, image, password: await bcrypt.hash(password, 12), date: Date.now() })
    rows.push(formatRow(doctor, password))
    await saveCredentials()
  }
  console.log(`Created/updated ${rows.length} hosted interview doctor accounts. Credentials saved to ${output}`)
} finally {
  await mongoose.disconnect()
}
