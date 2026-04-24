import React from 'react'
import CategoryList from '../componants/CategoryList'
import SearchFilter from '../componants/SearchFilter'

const ProductList = () => {
    return (
        <>
            <div className="container my-4">
                <SearchFilter />
                <CategoryList />
            </div>

        </>
    )
}

export default ProductList