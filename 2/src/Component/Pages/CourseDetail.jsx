import React from 'react';
import { useParams } from 'react-router-dom';

const CourseDetail = () => {

    const {a} = useParams()
    // console.log(a)

    return (
        <div>
            <h1>{a} Umayer Ahmad</h1>
        </div>
    );
};

export default CourseDetail;