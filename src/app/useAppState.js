import { useContext } from 'react'
import { StateContext } from './StateContext.jsx'

export default function useAppState() {
  return useContext(StateContext)
}
