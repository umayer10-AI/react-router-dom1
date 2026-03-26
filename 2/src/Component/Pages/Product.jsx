import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const Product = () => {

    const loc = useLocation()

    return (
        <div>
            <div className='flex justify-center gap-5 text-xl font-semibold mt-5'>
                <Link to='/product/men'>Men</Link>
                <Link to='/product/women'>Women</Link>
            </div>

            {
                loc.pathname ==='/product' && <h1>Product Page</h1>
            }

            <Outlet></Outlet>
        </div>
    );
};

export default Product;