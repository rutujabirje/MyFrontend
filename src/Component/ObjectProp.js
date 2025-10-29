import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const ObjectProp = ({name, age, address}) => {
    return (
        <div style={{textAlign:'center' , border:'2px solid black' , margin:'20px' , padding: '20px', backgroundColor:'lightpink'}}>
            <h1>Name : {name}</h1>
            <h1>Age : {age}</h1>
            <h1>Address : {address}</h1>

        </div>
    );
}

export default ObjectProp;