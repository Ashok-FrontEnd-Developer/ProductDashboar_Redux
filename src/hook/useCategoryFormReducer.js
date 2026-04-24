import React, { useCallback, useEffect, useReducer } from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
export const initialState = {
    id: "",
    categoryName: "",
    drugname: ""
}

export const actionType = {
    SET_FORM: "SET_FORM",
    UPDATE_FIELD: "UPDATE_FIELD",
    RESET: "RESET"
}
export const formReducer = (state, action) => {
    switch (action.type) {
        case actionType.SET_FORM:
            return {
                id: action.payload?.id || "",
                categoryName: action.payload?.categoryName || "",
                drugname: action.payload?.drugname || ""
            }
        case actionType.UPDATE_FIELD:
            return {
                ...state,
                [action.payload.name]: action.payload.value
            }
        case actionType.RESET:
            return initialState;

        default: return state
    }
}
const useCategoryFormReducer = () => {
    const [form, formDispatch] = useReducer(formReducer, initialState)
    const { products } = useSelector(state => state.products);
    const { id } = useParams()

    useEffect(() => {
        if (id && products?.length) {
            const exitingProduct = products.find((p) => p.id === id)
            if (exitingProduct) {
                formDispatch({
                    type: actionType.SET_FORM,
                    payload: exitingProduct
                })
            }
        }
    }, [products, id])

    const handleChange = useCallback((e) => {
        const { name, value } = e.target
        formDispatch({
            type: actionType.UPDATE_FIELD,
            payload: { name, value }
        })
    }, [])
    return { form, handleChange }
}
export default useCategoryFormReducer

