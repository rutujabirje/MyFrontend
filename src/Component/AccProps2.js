import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';
import Props from './Props2';

function AccProps2() {

    function getFinalPrice(price, discount) {
        return price - (price * discount / 100);
    };

    return (
        <div>
            <Props title="DELL" price="60000" dsPrice='40%' fprice={getFinalPrice(60000, 40)} />
            <Props title="ASUS" price="56000" dsPrice='30%' fprice={getFinalPrice(50000, 30)} />
            <Props title="HP" price="65000" dsPrice='50%' fprice={getFinalPrice(65000, 50)} />
        </div>
    );
}

export default AccProps2;