import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const Props2 = ({title, price, dsPrice, fprice}) => {
    return (
        
        <div style={{textAlign:'center' , border:'2px solid black' , margin:'20px' , padding: '40px', backgroundColor:'lightblue'}}>
            <h1>Product : {title}</h1>
            <h1>Price : {price}</h1>
            <h1>Discount : {dsPrice}</h1>
            <h1>Final Price : {fprice}</h1>

        </div>
    );
}

export default Props2;