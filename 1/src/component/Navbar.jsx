import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className='bg-cyan-800'>
            <div className='flex justify-between items-center px-8 py-5'>
                <h2 className='text-2xl font-bold'>Computers</h2>
                <div className='flex justify-center gap-7 font-semibold'>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/course">Course</Link>
                    <Link to="/product">Product</Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;