import React, { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteProducts, fetchProducts } from '../features/ecommerce/categorySlice';
import { toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router-dom';

const useCategory = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector(state => state.products);

    const navigate = useNavigate();

    // FETCH
    useEffect(() => {
        dispatch(fetchProducts())
    }, [])
    //PREFILL FORM

    const handleDelete = useCallback(async (id) => {
        const isConfirm = window.confirm("Are you sure, you want to delete the product ?")
        try {
            if (isConfirm) {
                await dispatch(deleteProducts(id)).unwrap()
                toast.success("Deleted Product Successfully")
            }
        } catch (err) {
            toast.error("Fails to delete PRoduct !")
        }

    }, [dispatch])
    //ADD
    const handleSubmit = useCallback(() => { }, [])

    //UPDATE
    const handleUpdate = useCallback(() => { }, [])

    //Navigation
    const navigateHandleEdit = useCallback((id) => {
        navigate(`product/${id}`)
    }, [])

    return { products, loading, error, handleDelete, navigateHandleEdit, handleSubmit, handleUpdate }
}

export default useCategory