import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from "./Pages/About";
import Product from './Pages/Product';
import NotFound from './Pages/NotFound';
import Men from './Pages/Men';
import Women from './Women';
import Kid from './Pages/Kid';
import Courses from './Pages/Courses';
import CourseDetails from './Pages/CourseDetails';

const P1 = () => {
    return (
        
        <div>
            <Routes>
                <Route path='/' element={<Home></Home>}></Route>
                <Route path='/about' element={<About></About>}></Route>
                <Route path='/course' element={<Courses></Courses>}></Route>
                <Route path='/course/:id' element={<CourseDetails></CourseDetails>}></Route>
                <Route path='/product' element={<Product></Product>}>
                    <Route path='men' element={<Men></Men>}></Route>
                    <Route path='women' element={<Women></Women>}></Route>
                    <Route path='kid' element={<Kid></Kid>}></Route>
                </Route>
                <Route path='*' element={<NotFound></NotFound>}></Route>
            </Routes>
        </div>
    );
};

export default P1;