import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar2 = () => {

    const n = useNavigate();

    // const click = () => {
    //     n('/');
    // }

    return (
        <div>
            <button onClick={() => n('/')} className='btn btn-error m-3'>Return to Home Page</button>
            <button onClick={() => n(-1)} className='btn btn-error m-3'>Back</button>
            <button onClick={() => n(1)} className='btn btn-error m-3'>Next</button>
        </div>
    );
};

export default Navbar2;