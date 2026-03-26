import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';

const Product = () => {

    const loc = useLocation();

    return (
        <div>
            <div className='flex justify-center items-center text-lg mt-5 font-semibold gap-4'>
                <Link to='/product/men'>Men</Link>
                <Link to='/product/women'>Women</Link>
                <Link to='/product/kid'>Kid</Link>
            </div>
            
            {
                loc.pathname === "/product" && <h1>Product Page</h1>
            }

            <Outlet></Outlet>
        </div>
    );
};

export default Product;