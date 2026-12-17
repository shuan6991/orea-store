import type { Favorito } from "../types"

export type BisuteriaActions =
    { type: 'modal', payload: { img: Favorito['img'] } } |
    { type: 'clos-modal' }


export type BisuteriaState = {
    modal: boolean
    imgSelected: string
}


export const initialState: BisuteriaState = {
    modal: false,
    imgSelected: ''
}


export const bisuteriaReducer = (
    state: BisuteriaState = initialState,
    action: BisuteriaActions
) => {

    if (action.type === 'modal') {

        return {
            ...state,
            modal: true,
            imgSelected: action.payload.img
        }
    }


    if (action.type === 'clos-modal') {
        return {
            ...state,
            modal: false,
            imgSelected: ''

        }
    }

    return state
}


