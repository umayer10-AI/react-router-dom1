import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div>
            <div className='flex justify-between items-center px-10 bg-cyan-800 py-3'>
                <h2 className='text-2xl font-bold'>Navbar</h2>
                <ul className='flex justify-center items-center gap-8 font-semibold'>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/course">Course</Link>
                    <Link to="/product">Product</Link>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;