import React from 'react'
import useFetch from '../../hooks/useFetch';
import Loading from '../Loading/Loading';
import DisplayProduct from '../displayProduct/DisplayProduct';


export default function Products() {

    const { data, error, isLoading } = useFetch('https://dummyjson.com/products');
    if (isLoading) {
        return <Loading />
    }
    return (
        <DisplayProduct data={data}/>
    )
}
