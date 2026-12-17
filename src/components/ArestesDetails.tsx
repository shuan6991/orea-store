import type { Favorito } from "../types"
import { motion } from 'motion/react'
import ExpenseModal from "./ExpenseModal"
import { useBisuteria } from "../hooks/useBisuteria"

type AretesDetailsProps = {
    are : Favorito
}

export default function ArestesDetails({are}: AretesDetailsProps) {

  const {img} = are
   const{dispatch} = useBisuteria()

  return (
   <div className=" shadow-lg rounded-lg ">

            <button onClick={() => dispatch({type:'modal', payload:{img}})} className="cursor-pointer">
                <img  className="w-full rounded-lg" src={`./aretes/${are.img}.png`} alt="imagen categoria" />
            </button>


            <div className=" items-center p-3 space-y-2">
                <p className="text-md md:text-lg">{are.name}</p>
                <p>{`$${are.precio}`}</p>
                <motion.input
                    whileHover={{ backgroundColor: '#111827', color: "#ffffff" }}
                    transition={{ duration: .5 }}
                    type="button"
                    value="Agregar al carrito"
                    className="border text-sm w-full p-2 uppercase rounded-lg cursor-pointer" />
            </div>

            <ExpenseModal />

        </div>
  )
}
