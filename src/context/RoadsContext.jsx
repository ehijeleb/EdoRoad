import { createContext, useContext, useState } from 'react'
import { roads as initialRoads } from '../data/roads'

const RoadsContext = createContext(null)

export function RoadsProvider({ children }) {
  const [roads, setRoads] = useState(initialRoads)

  function updateRoad(id, patch) {
    setRoads(prev => prev.map(r => r.id === id ? { ...r, ...patch } : r))
  }

  function addUpdate(id, note) {
    const date = new Date().toISOString().slice(0, 10)
    setRoads(prev => prev.map(r =>
      r.id === id ? { ...r, updates: [{ date, note }, ...r.updates] } : r
    ))
  }

  return (
    <RoadsContext.Provider value={{ roads, updateRoad, addUpdate }}>
      {children}
    </RoadsContext.Provider>
  )
}

export function useRoads() { return useContext(RoadsContext) }
