import React, { useState } from "react";

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function Color() {
    const [color, setColor] = useState("");
    return (
           
        <div>        
             <h1>Color  Gallery</h1><br></br>
            <button class="btn ms-3 btn-danger btn-lg" onClick={function(){setColor("Red")}}>Red</button>
            <button class="btn ms-3 btn-success btn-lg" onClick={()=> setColor("Green")}>Green</button>
            <button class="btn ms-3 btn-primary btn-lg" onClick={()=> setColor("Blue")}>Blue</button>
            <button class="btn ms-3 btn-dark btn-lg" onClick={()=> setColor("Grey")}>Grey</button>
<br></br><br></br>
            
            <h3 style={{color:color}}>You cliked {color}</h3>
            
        </div>
    );
}


export default Color;