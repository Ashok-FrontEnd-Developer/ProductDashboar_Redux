import { createSelector } from "@reduxjs/toolkit"

export const selectProduct = (state) => state.products.products
export const selectSearch = (state) => state.products.searchText

export const selectFilteredValue = createSelector([selectProduct, selectSearch], (products, searchText) => {

    let filtered = products || [];
    const query = searchText.trim().toLowerCase();
    if (query?.length > 0) {
        filtered = filtered.filter((p) => p.categoryName.toLowerCase().includes(query));

    }
    return filtered
})