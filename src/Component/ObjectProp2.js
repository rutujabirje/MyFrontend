import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';
import ObjectProp from './ObjectProp';

function ObjectProp2() {

    return (
        <div>
            <ObjectProp name="Rutuja" age='23' address='Kolhapur'/>
            <ObjectProp name="Geeta" age='22' address='Pune'/>
            <ObjectProp name="Babita" age='24' address='Mumbai'/>
        </div>
    );
}

export default ObjectProp2;