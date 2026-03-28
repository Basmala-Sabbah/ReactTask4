import React from 'react'
import headerImage from '../../images/h.png'
import Category from '../category/Category'
import ProductLimit from '../ProductLimit/ProductLimit'

export default function Header() {
    return (
        <>
            <header className='mb-5'>
                <img src={headerImage} alt="" className='w-100' />
            </header>
            <Category/>
            <ProductLimit/>
        </>
    )
}