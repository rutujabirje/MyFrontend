import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const Props = ({title, price, val}) => {
    return (
        <div style={{textAlign:'center' , border:'2px solid black' , margin:'20px' , padding: '20px', backgroundColor:'lightblue'}}>
            <h1>Product : {title}</h1>
            <h1>Price : {price}</h1>

            {val && val.map ((item, index) => (
                <li key={index}>{item}</li>
            ))
        }
        </div>
    );
}

export default Props;