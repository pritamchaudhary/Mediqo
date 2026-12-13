import doc1 from '../assets/doc1.webp'
import doc2 from '../assets/doc2.webp'
import doc3 from '../assets/doc3.webp'
import doc4 from '../assets/doc4.webp'
import doc5 from '../assets/doc5.webp'
import doc6 from '../assets/doc6.webp'
import doc7 from '../assets/doc7.webp'
import doc8 from '../assets/doc8.webp'
import doc9 from '../assets/doc9.webp'
import doc10 from '../assets/doc10.webp'
import doc11 from '../assets/doc11.webp'
import doc12 from '../assets/doc12.webp'
import doc13 from '../assets/doc13.webp'
import doc14 from '../assets/doc14.webp'
import doc15 from '../assets/doc15.webp'

// Illustrative profiles fill empty catalog spaces. They are never sent to the API or bookable.
const portraits = [doc1, doc2, doc3, doc4, doc5, doc6, doc7, doc8, doc9, doc10, doc11, doc12, doc13, doc14, doc15]

const profiles = {
  'General physician': [
    ['Dr. Arjun Mehta', 'preventive care and everyday health questions', 1],
    ['Dr. Nisha Kapoor', 'long term wellness and routine checkups', 2],
    ['Dr. Daniel Ross', 'early diagnosis and practical care plans', 3],
    ['Dr. Priya Shah', 'family health and lifestyle guidance', 5],
    ['Dr. Omar Farooq', 'primary care for adults and seniors', 6],
  ],
  Gynecologist: [
    ['Dr. Ananya Rao', 'women’s health and preventive consultations', 9],
    ['Dr. Sofia Mitchell', 'reproductive health and compassionate guidance', 13],
    ['Dr. Kavya Menon', 'routine gynecological care and patient education', 11],
    ['Dr. Leena Thomas', 'personalized care across life stages', 15],
    ['Dr. Maya Banerjee', 'wellness visits and careful follow up', 2],
  ],
  Dermatologist: [
    ['Dr. Rohan Sethi', 'skin health and common dermatology concerns', 14],
    ['Dr. Aisha Khan', 'patient education and skin care planning', 5],
    ['Dr. Elena Brooks', 'routine skin evaluations and prevention', 15],
    ['Dr. Dev Patel', 'practical care for skin and hair concerns', 12],
    ['Dr. Isha Verma', 'individualized dermatology consultations', 13],
  ],
  Pediatricians: [
    ['Dr. Meera Iyer', 'child wellness and developmental care', 11],
    ['Dr. Ethan Cole', 'everyday pediatric health questions', 4],
    ['Dr. Sana Ali', 'preventive care for children and adolescents', 9],
    ['Dr. Riya Nair', 'family centered pediatric guidance', 2],
    ['Dr. Lucas Chen', 'growth checkups and childhood wellness', 10],
  ],
  Neurologist: [
    ['Dr. Aditya Sen', 'neurological evaluations and ongoing care', 6],
    ['Dr. Grace Kim', 'patient centered neurological consultations', 13],
    ['Dr. Sameer Gupta', 'headache assessment and follow up care', 1],
    ['Dr. Tara Joshi', 'clear explanations of neurological symptoms', 5],
    ['Dr. Marcus Lee', 'care planning for complex neurological needs', 7],
  ],
  Gastroenterologist: [
    ['Dr. Oliver Grant', 'patient focused digestive consultations', 8],
    ['Dr. Neha Batra', 'digestive health and preventive care', 9],
    ['Dr. Farah Siddiqui', 'gastrointestinal health education', 11],
    ['Dr. Vikram Malhotra', 'digestive symptoms and practical care plans', 14],
    ['Dr. Amelia Park', 'long term digestive wellness', 15],
  ],
}

export const demoDoctors = Object.entries(profiles).flatMap(([speciality, entries], specialtyIndex) => entries.map(([name, focus, portraitNumber], index) => ({
  _id: `demo-${specialtyIndex}-${index}`,
  name,
  speciality,
  image: portraits[portraitNumber - 1],
  degree: 'Illustrative profile',
  experience: `${3 + (index * 2 + specialtyIndex) % 12} Years`,
  about: `${name} is an illustrative Mediqo profile showing how a doctor listing can describe ${focus}. This is a demo profile and does not represent a verified clinician.`,
  available: false,
  demo: true,
  slots_booked: {},
})))

