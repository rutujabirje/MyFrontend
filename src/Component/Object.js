import React,{useState} from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function Object() {
    const [info] = useState({
        name:"Rutuja",
        Age:"22",
        Address:"Kolhapur"
        });

    return(
        <div>
            <br></br>
            <table border='2' class='bg-info' align='center'>
            <div class='row'>
            <h1>About Myself</h1><br></br><br></br><br></br>
            
            <div class='col'>
            <h3>Name:{info.name}</h3>
            </div>
             <div class='col'>
            <h3>Age:{info.Age}</h3>
            </div>
            <div class='col'>
            <h3>Address:{info.Address}</h3>
            </div>
            </div>
            </table>
        </div>
    );

   
}

export default Object;