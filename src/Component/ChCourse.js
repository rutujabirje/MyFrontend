import React, {useState} from 'react';

function Course(){

    const [student, setStudent] = useState({
        name : "Rutuja",
        age : 22,
        course : "MCA"
    });

    function myCourse(){
        setStudent({...student, course: "React Developer"})
    }

    return(
        <div>
            <h2>{student.name}</h2>
            <h2>Age : {student.age}</h2>
            <h2>Course : {student.course}</h2>
            <button onClick={myCourse}>Change Course</button>
        </div>
    );
}

export default Course;