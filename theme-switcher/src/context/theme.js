import React, { useContext } from 'react'

const Themecontext = React.createContext({
    thememode:"light",
    lighttheme: () => {},
    darktheme: () => {}
})

export const ThemeProvider = Themecontext.Provider

export default function useTheme(){
    return useContext(Themecontext)
}