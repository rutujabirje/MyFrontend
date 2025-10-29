import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function InputObject() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [address, setAddress] = useState('');
    const [details, setDetails] = useState({});

    function submit(e) {
        e.preventDefault();

        setDetails({
            name: name,
            age: age,
            address: address
        });
    }

    function myName(e) {
        setName(e.target.value);
    }

    function myAge(e) {
        setAge(e.target.value);
    }

    function myAdd(e) {
        setAddress(e.target.value);
    }

    return (
        <div className="container mt-4">
            <h1>About Myself</h1><br />

            <form>
                <label>Name : </label>
                <input type="text" onChange={myName} /><br /><br />

                <label>Age : </label>
                <input type="number" onChange={myAge} /><br /><br />

                <label>Address : </label>
                <input type="text" onChange={myAdd} /><br /><br />

                <button class="btn btn-success btn-lg" onClick={submit}>Submit</button>
            </form>

            <div className="mt-4">
                <h3>Details</h3>
                <p>Name : {details.name}</p>
                <p>Age : {details.age}</p>
                <p>Address : {details.address}</p>

            </div>
        </div>
    );
}

export default InputObject;
