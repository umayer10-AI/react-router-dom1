import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar2 = () => {

    const navigate = useNavigate();

    return (
        <div className='flex gap-3 m-4'>
            <button onClick={() => navigate('/')} className='btn btn-warning'>Return to Home</button>
            <button onClick={() => navigate(-1)} className='btn btn-error'>Back</button>
            <button onClick={() => navigate(1)} className='btn btn-accent'>Next</button>
        </div>
    );
};

export default Navbar2;