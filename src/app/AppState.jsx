import { useMemo, useState } from 'react'
import { StateContext } from './StateContext.jsx'

const KEY = 'barangaylink-demo-v1'
const today = new Date().toISOString().slice(0, 10)
const nextReference = (rows, prefix, width) => {
  const last = rows.reduce((max, row) => {
    const number = Number(row.id?.match(/(\d+)$/)?.[1] || 0)
    return Math.max(max, number)
  }, 0)
  return `${prefix}${String(last + 1).padStart(width, '0')}`
}
const seed = {
  requests: [
    { id: 'BL-2026-0042', type: 'Barangay Clearance', purpose: 'Local employment', submitted: '2026-12-12', status: 'Approved', resident: 'Mikaela Santos', address: '24 Sampaguita St., Poblacion', contact: '0917 555 0142', notes: 'For employment application', remarks: '', fee: 50 },
    { id: 'BL-2026-0041', type: 'Certificate of Residency', purpose: 'School enrollment', submitted: '2026-12-14', status: 'Pending', resident: 'Mikaela Santos', address: '24 Sampaguita St., Poblacion', contact: '0917 555 0142', notes: 'Required by university registrar', remarks: '', fee: 30 },
    { id: 'BL-2026-0040', type: 'Certificate of Indigency', purpose: 'Medical assistance', submitted: '2026-12-10', status: 'For pickup', resident: 'Lorenzo Reyes', address: '18 Ilang-Ilang Ave., Poblacion', contact: '0918 220 3811', notes: 'Medical assistance application', remarks: '', fee: 0 },
  ],
  complaints: [
    { id: 'CMP-2026-018', category: 'Public safety', subject: 'Streetlight out on Ilang-Ilang', description: 'The streetlight near the corner has been out for three nights.', date: '2026-12-15', status: 'In progress', resident: 'Mikaela Santos', remarks: 'Forwarded to the maintenance team.' },
    { id: 'CMP-2026-017', category: 'Sanitation', subject: 'Missed waste collection', description: 'Waste was not collected on the scheduled date.', date: '2026-12-11', status: 'Resolved', resident: 'Lorenzo Reyes', remarks: 'Collection completed on December 12.' },
  ],
  appointments: [
    { id: 'APT-2026-031', service: 'Document pickup', date: '2026-12-19', time: '09:30', purpose: 'Pick up clearance', status: 'Approved', resident: 'Mikaela Santos', notes: '' },
    { id: 'APT-2026-030', service: 'Barangay consultation', date: '2026-12-20', time: '14:00', purpose: 'Community concern', status: 'Pending', resident: 'Lorenzo Reyes', notes: '' },
  ],
  announcements: [
    { id: 'ANN-01', title: 'Community clean-up drive this Saturday', category: 'Community', date: '2026-12-16', description: 'Join your neighbors for our monthly clean-up drive. Meet at the barangay hall at 6:30 AM. Gloves and refreshments will be provided.' },
    { id: 'ANN-02', title: 'Holiday service hours', category: 'Advisory', date: '2026-12-14', description: 'The barangay office will be open from 8:00 AM to 12:00 PM on December 24 and closed on December 25.' },
    { id: 'ANN-03', title: 'Free health screening at the covered court', category: 'Health', date: '2026-12-10', description: 'Residents may avail of blood pressure checks and basic health screening on December 21, 8:00 AM–3:00 PM.' },
  ],
  residents: [
    { id: 'RES-001', name: 'Mikaela Santos', address: '24 Sampaguita St., Poblacion', contact: '0917 555 0142', email: 'mikaela.santos@example.test', household: '3', status: 'Active' },
    { id: 'RES-002', name: 'Lorenzo Reyes', address: '18 Ilang-Ilang Ave., Poblacion', contact: '0918 220 3811', email: 'lorenzo.reyes@example.test', household: '4', status: 'Active' },
    { id: 'RES-003', name: 'Andrea Villanueva', address: '7 Mabini St., Zone 2', contact: '0920 441 7620', email: 'andrea.villanueva@example.test', household: '2', status: 'Active' },
    { id: 'RES-004', name: 'Gabriel Dela Cruz', address: '31 Rizal Ave., Poblacion', contact: '0916 333 8024', email: 'gabriel.delacruz@example.test', household: '5', status: 'Active' },
  ],
  profile: { name: 'Mikaela Santos', address: '24 Sampaguita St., Poblacion', contact: '0917 555 0142', email: 'mikaela.santos@example.test', birthdate: '1998-04-18', civilStatus: 'Single', household: '3' },
}

function readState() {
  try { return { ...seed, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return seed }
}

export function StateProvider({ children }) {
  const [data, setData] = useState(readState)
  const update = (key, updater) => setData(current => {
    const next = { ...current, [key]: typeof updater === 'function' ? updater(current[key]) : updater }
    localStorage.setItem(KEY, JSON.stringify(next))
    return next
  })
  const actions = useMemo(() => ({
    addRequest: form => update('requests', rows => [{ ...form, id: nextReference(rows, 'BL-2026-', 4), submitted: today, status: 'Pending', resident: data.profile.name, address: data.profile.address, contact: data.profile.contact, remarks: '', fee: form.type.includes('Indigency') ? 0 : form.type.includes('Business') ? 150 : 50 }, ...rows]),
    setRequestStatus: (id, status, remarks = '') => update('requests', rows => rows.map(row => row.id === id ? { ...row, status, remarks } : row)),
    addComplaint: form => update('complaints', rows => [{ ...form, id: nextReference(rows, 'CMP-2026-', 3), status: 'Submitted', resident: data.profile.name, remarks: '' }, ...rows]),
    updateComplaint: (id, status, remarks) => update('complaints', rows => rows.map(row => row.id === id ? { ...row, status, remarks } : row)),
    addAppointment: form => update('appointments', rows => [{ ...form, id: nextReference(rows, 'APT-2026-', 3), status: 'Pending', resident: data.profile.name, notes: '' }, ...rows]),
    setAppointmentStatus: (id, status) => update('appointments', rows => rows.map(row => row.id === id ? { ...row, status } : row)),
    saveAnnouncement: form => update('announcements', rows => form.id ? rows.map(row => row.id === form.id ? form : row) : [{ ...form, id: `ANN-${Date.now()}` }, ...rows]),
    deleteAnnouncement: id => update('announcements', rows => rows.filter(row => row.id !== id)),
    saveResident: form => update('residents', rows => form.id ? rows.map(row => row.id === form.id ? form : row) : [{ ...form, id: `RES-${String(rows.length + 1).padStart(3, '0')}` }, ...rows]),
    saveProfile: form => setData(current => {
      const previousName = current.profile.name
      const rename = rows => rows.map(row => row.resident === previousName ? { ...row, resident: form.name, address: row.address ? form.address : row.address, contact: row.contact ? form.contact : row.contact } : row)
      const next = {
        ...current,
        profile: form,
        requests: rename(current.requests),
        complaints: rename(current.complaints),
        appointments: rename(current.appointments),
        residents: current.residents.map(row => row.name === previousName ? { ...row, name: form.name, address: form.address, contact: form.contact, email: form.email } : row),
      }
      localStorage.setItem(KEY, JSON.stringify(next))
      return next
    }),
  }), [data.profile])
  return <StateContext.Provider value={{ data, ...actions }}>{children}</StateContext.Provider>
}
