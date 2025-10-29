import React, {useState} from 'react';

function Profile(){

    const [name, setName] = useState("Rutuja");
    const [age, setAge] = useState("22");
    const [city, setCity] = useState("Kolhapur")

    function mycity(){
        setCity("Pune")
    }

    return(
        <div>
            <h2>Name : {name}</h2>
            <h4>Age : {age}</h4>
            <h4>City: {city}</h4>
            <button onClick={mycity}>Move To Pune</button>
        </div>
    );
}

export default Profile;
