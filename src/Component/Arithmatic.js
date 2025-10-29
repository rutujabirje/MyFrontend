import React, { useState } from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function Arithmatic() {
    const [no1, setNo1] = useState("");
    const [no2, setNo2] = useState("");
    const [result, setResult] = useState();

    // function add() {
    //     setResult(Number(no1) + Number(no2));
    // };

    function sub() {
        setResult(Number(no1) - Number(no2));
    };

    //  function mul() {
    //     setResult(Number(no1) * Number(no2));
    // };

    function div(){
        setResult(Number(no1) / Number(no2));
    }

    function change1(ch){                 //we can also declare event in function like this
        setNo1(ch.target.value)
    }

    return (
        <div>
            <h1>Arithmatic Operations</h1><br></br><br></br>

            <label><strong>No 1 : </strong></label>
            <input type='int' placeholder='Enter No 1' class="ms-3" value={no1} onChange={change1}></input>

            <label class="ms-5"><strong>No 2 : </strong></label>
            <input type='int' placeholder='Enter No 2' class="ms-2" value={no2} onChange={function change2(ch){setNo2(ch.target.value)}}></input>
            <br></br><br></br>

            <button class="btn btn-outline-primary btn-lg" onClick={function () { setResult(+no1 + +no2) }}>Add</button>
            <button class="btn btn-outline-danger btn-lg ms-3" onClick={sub}>Substract</button>
            <button class="btn btn-outline-success btn-lg ms-3" onClick={function () { setResult(no1 * no2) }}>Multiply</button>
            <button class="btn btn-outline-warning btn-lg ms-3" onClick={div}>Division</button>

            <br /><br />

            <h5>Result is : <input type="text" class="ms-2" value={result !== null ? result : "N/A"} readOnly/></h5>

        </div>
    );
}

export default Arithmatic;