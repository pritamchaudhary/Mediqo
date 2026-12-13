const groups = [
  { speciality: 'General physician', degree: 'MBBS, MD (General Medicine)', baseFee: 600, doctors: [
    ['Arjun Mehta', 'preventive visits and everyday health concerns'],
    ['Nisha Kapoor', 'routine checkups and long term wellness'],
    ['Daniel Ross', 'first consultations and care planning'],
    ['Priya Shah', 'family health and lifestyle conversations'],
    ['Omar Farooq', 'adult and senior primary care']
  ] },
  { speciality: 'Gynecologist', degree: 'MBBS, MS (Obstetrics and Gynaecology)', baseFee: 800, doctors: [
    ['Ananya Rao', 'preventive women’s health visits'],
    ['Sofia Mitchell', 'reproductive health consultations'],
    ['Kavya Menon', 'routine gynaecological care'],
    ['Leena Thomas', 'care across different life stages'],
    ['Maya Banerjee', 'wellness visits and follow up care']
  ] },
  { speciality: 'Dermatologist', degree: 'MBBS, MD (Dermatology)', baseFee: 750, doctors: [
    ['Rohan Sethi', 'skin health consultations'],
    ['Aisha Khan', 'skin care planning and education'],
    ['Elena Brooks', 'routine skin evaluations'],
    ['Dev Patel', 'skin and hair concerns'],
    ['Isha Verma', 'individualised dermatology visits']
  ] },
  { speciality: 'Pediatricians', degree: 'MBBS, MD (Paediatrics)', baseFee: 650, doctors: [
    ['Meera Iyer', 'child wellness visits'],
    ['Ethan Cole', 'everyday paediatric questions'],
    ['Sana Ali', 'preventive care for children'],
    ['Riya Nair', 'family centred paediatric visits'],
    ['Lucas Chen', 'growth and development checkups']
  ] },
  { speciality: 'Neurologist', degree: 'MBBS, DM (Neurology)', baseFee: 1100, doctors: [
    ['Aditya Sen', 'neurological consultations'],
    ['Grace Kim', 'patient centred neurological visits'],
    ['Sameer Gupta', 'headache consultations'],
    ['Tara Joshi', 'discussion of neurological concerns'],
    ['Marcus Lee', 'ongoing neurological care planning']
  ] },
  { speciality: 'Gastroenterologist', degree: 'MBBS, DM (Gastroenterology)', baseFee: 1000, doctors: [
    ['Oliver Grant', 'digestive health consultations'],
    ['Neha Batra', 'preventive digestive care'],
    ['Farah Siddiqui', 'gastrointestinal health education'],
    ['Vikram Malhotra', 'digestive symptom consultations'],
    ['Amelia Park', 'long term digestive wellness']
  ] }
]

export const interviewDoctors = groups.flatMap((group, groupIndex) => group.doctors.map(([name, focus], index) => {
  const number = groupIndex * 5 + index + 1
  return {
    email: `doctor${String(number).padStart(2, '0')}@mediqo.test`,
    name: `Dr. ${name}`,
    speciality: group.speciality,
    degree: group.degree,
    registrationNumber: `PORTFOLIO-${String(number).padStart(3, '0')}`,
    experience: `${5 + (index * 2 + groupIndex) % 13} Years`,
    about: `${name} focuses on ${focus}. The profile highlights a clear, approachable consultation experience and practical follow up on the Mediqo platform.`,
    fees: group.baseFee + index * 50,
    available: true,
    address: { line1: 'Mediqo Virtual Clinic', line2: 'Online appointment demonstration' },
    imageIndex: ((number - 1) % 15) + 1,
    isTestProfile: true
  }
}))
