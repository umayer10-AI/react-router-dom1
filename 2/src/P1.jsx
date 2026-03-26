import React from 'react';
import {Route, Routes} from "react-router-dom"
import Home from './Component/Pages/Home';
import About from './Component/Pages/About';
import Course from './Component/Pages/Course';
import Product from './Component/Pages/Product';
import NotFound from './Component/Pages/NotFound';
import Men from './Component/Pages/Men';
import Women from './Component/Pages/Women';
import CourseDetail from './Component/Pages/CourseDetail';

const P1 = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={<Home></Home>}></Route>
                <Route path='/about' element={<About></About>}></Route>
                <Route path='/course' element={<Course></Course>}></Route>
                <Route path='/course/:a' element={<CourseDetail></CourseDetail>}></Route>
                <Route path='/product' element={<Product></Product>}>
                    <Route path='men' element={<Men></Men>}></Route>
                    <Route path='women' element={<Women></Women>}></Route>
                </Route>
                <Route path='*' element={<NotFound></NotFound>}></Route>
            </Routes>
        </div>
    );
};

export default P1;