import React from 'react';
import { useParams } from 'react-router-dom';

const CourseDetails = () => {

    const p = useParams();
    console.log(p.id)

    return (
        <div>
            <h1>{p.id} Course Details</h1>
        </div>
    );
};

export default CourseDetails;