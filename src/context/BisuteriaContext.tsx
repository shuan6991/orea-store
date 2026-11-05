import { createContext, useReducer, type Dispatch, type ReactNode } from "react";
import { bisuteriaReducer, initialState, type BisuteriaActions, type BisuteriaState } from "../reducer/bisuteriaReducer";

type BisuteriaProviderProps = {
    children: ReactNode
}

type BisuteriaContextProps = {
   state: BisuteriaState
   dispatch : Dispatch<BisuteriaActions>
}

export const BisuteriaContext = createContext<BisuteriaContextProps>(null!);


export const BisuteriaProvider = ({children}: BisuteriaProviderProps)=>{
    const [state, dispatch] = useReducer(bisuteriaReducer, initialState)

    return(
        <BisuteriaContext.Provider
            value={{
                state,
                dispatch
            }}
        >
            {children}
        </BisuteriaContext.Provider>
    )

}