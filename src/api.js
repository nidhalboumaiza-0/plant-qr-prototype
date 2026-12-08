import { PLANTS } from './data.js'

// In production, replace the body with:
//   const res = await fetch(`https://<their-api>/api/plants/${id}`)
//   if (!res.ok) throw new Error('not found')
//   return res.json()
export async function getPlant(id) {
  await new Promise((r) => setTimeout(r, 450)) // simulate network
  const p = PLANTS.find((x) => x.id === id)
  if (!p) throw new Error('not found')
  return p
}
export const listPlants = () => PLANTS
