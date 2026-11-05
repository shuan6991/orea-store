import { useContext } from "react";
import { BisuteriaContext } from "../context/BisuteriaContext";


export const useBisuteria = ()=>{
    const context = useContext(BisuteriaContext)

    if(!context)
        throw new Error('Hace falta el context')

    return context

}