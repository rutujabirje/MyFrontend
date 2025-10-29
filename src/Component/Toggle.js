import React, {useState} from 'react';

function Toggle(){

    const [isOn , setIsOn] = useState(false);

    function tg(){
        setIsOn(!isOn)
    }

    return(
        <div class='pt-3'>
            <h2>The light is {isOn ? "on" : "off"}</h2>
            <button onClick={tg}>Toggle</button>
        </div>
    )
}

export default Toggle;