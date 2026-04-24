import React from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import useCategoryFormReducer from '../hook/useCategoryFormReducer';
import useCategory from '../hook/useCategory';

const FormHandling = ({ isEdit = false }) => {
    const { form, handleChange } = useCategoryFormReducer()
    const { handleSubmit, handleUpdate } = useCategory()
    return (
        <>
            <Form className='border p-4' onSubmit={isEdit ? handleSubmit : handleUpdate}>
                <Form.Group className="mb-3" controlId="categoryName" >
                    <Form.Label>Category</Form.Label>
                    <Form.Control type="text" placeholder="Enter Category " name="categoryName" value={form.categoryName} onChange={handleChange} />
                </Form.Group>

                <Form.Group className="mb-3" controlId="drugname">
                    <Form.Label>DrugName</Form.Label>
                    <Form.Control type="text" placeholder="Enter Drug Name" name="drugname" value={form.drugname} onChange={handleChange} />
                </Form.Group>

                <Button variant="primary" type="submit">
                    {isEdit ? "Submit" : "Update"}
                </Button>
            </Form>
        </>
    )
}

export default FormHandling