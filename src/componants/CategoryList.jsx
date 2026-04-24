import React from 'react'
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import useCategory from '../hook/useCategory';
import { useSelector } from 'react-redux';
import { selectFilteredValue } from '../features/ecommerce/categorySelector';

const CategoryList = () => {

    const { loading, error, handleDelete, navigateHandleEdit } = useCategory();
    const products = useSelector(selectFilteredValue);

    return (
        <>
            {loading && <h4>Loading Products...</h4>}
            {error && <h4 className='text-danger'>{error}</h4>}

            {!loading && !error && (
                <Table striped bordered hover>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>Category Name</th>
                            <th>Drugname</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products && products.length > 0 ? (products.map((p) => (
                                <tr key={p.id}>
                                    <td>{p.id}</td>
                                    <td>{p.categoryName}</td>
                                    <td>{p.drugname}</td>
                                    <td><Button variant="primary" className='btn-sm mx-2' onClick={() => navigateHandleEdit(p.id)}>Edit</Button>
                                        <Button variant="danger" className='btn-sm' onClick={() => handleDelete(p.id)}>Delete</Button></td>
                                </tr>
                            )
                            )) : (<tr><td>No Record Found</td></tr>)
                        }
                    </tbody>
                </Table>
            )}


        </>
    )
}

export default CategoryList