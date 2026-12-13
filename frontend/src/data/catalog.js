export const fillSpecialties = (realDoctors, demoDoctors, minimum = 5) => {
  const filled = [...realDoctors]
  for (const speciality of new Set(demoDoctors.map(doctor => doctor.speciality))) {
    const count = realDoctors.filter(doctor => doctor.speciality === speciality).length
    filled.push(...demoDoctors.filter(doctor => doctor.speciality === speciality).slice(0, Math.max(0, minimum - count)))
  }
  return filled
}
