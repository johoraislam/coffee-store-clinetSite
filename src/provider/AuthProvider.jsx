import { createContext } from "react"

const AuthContext = createContext(null)
const AuthProvider = ({ children }) => {
  return (
    <AuthContext.Provider value={{name:'Aminul'}}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider