import React, { useState } from "react";

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';


const Counter = () => {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
        

        // if (count % 2 === 0) {
        //     return "Number is even";
        // } else {
        //     return "Number is odd";
        // }
    };

    const decrement = () => {
        setCount(count - 1);

    };

    return (
        <div>
            <h1 class="text-primary">Counter App</h1><br></br>
            <strong><h5>Count : {count}</h5></strong><br></br>
            <strong><h5>Even / Odd ? : {count} is {count % 2 === 0 ? 'Even' : 'Odd'}</h5></strong><br></br>
            <button class="btn ms-3 btn-success" onClick={increment}>Increment</button>
            <button class="btn ms-3 btn-danger" onClick={decrement}>Decrement</button>




        </div>


    );

};

export default Counter;



