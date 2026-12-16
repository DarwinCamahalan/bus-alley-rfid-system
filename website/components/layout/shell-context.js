import { createContext, useContext } from 'react'

export const ShellContext = createContext({ openAddCard: () => {} })
export const useShell = () => useContext(ShellContext)
