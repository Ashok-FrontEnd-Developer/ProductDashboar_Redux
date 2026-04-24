import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchText } from '../features/ecommerce/categorySlice';
import usedebounce from '../hook/usedebounce';

const SearchFilter = () => {
    const dispatch = useDispatch();

    const { searchText } = useSelector(state => state.products);
    const [input, setInput] = useState(searchText)
    const { debounceValue } = usedebounce(input, 500)

    useEffect(() => {
        dispatch(setSearchText(debounceValue))
    }, [debounceValue, dispatch])
    return (
        <>
            <Form>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Control type="text" placeholder="Search Product" value={input || ""} onChange={(e) => setInput(e.target.value)} />
                </Form.Group>
            </Form>
        </>
    )
}

export default SearchFilter
