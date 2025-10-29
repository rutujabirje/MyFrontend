import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';
import Props from './Props';

function AccProps() {

    let arr = ["apple", "samsung" , "vivo"];

    return (
        <div>
            <Props title="DELL" price="60000"/>
            <Props title="ASUS" price="56000" val={arr}/>
            <Props title="HP" price="650000"/>
        </div>
    );
}

export default AccProps;