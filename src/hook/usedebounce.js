import React, { useEffect, useState } from 'react'

const usedebounce = (value, delay = 500) => {
    const [debounceValue, setDebounceValue] = useState(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceValue(value)
        }, delay)
        return () => clearTimeout(timer)
    }, [value, delay])
    return { debounceValue }
}

export default usedebounce