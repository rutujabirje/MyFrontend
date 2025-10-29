import React, {useState} from 'react';
import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function InputName(){

    const [name, setName] = useState("");

    function myname(e){
        setName(e.target.value)
    }


    return(
        <div class='pt-3'>
            <input type='text' placeholder='Enter your name' onChange={myname}></input>
            <h2>Hello {name}</h2>
        </div>
    );
}

export default InputName;