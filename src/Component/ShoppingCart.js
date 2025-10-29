import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function ToDoCart() {
    const [additem, setAdd] = useState("");
    const [add1, setAdd1] = useState([]);

    
    function add() {
        if (!additem) {
            alert("Enter the text");
        } 
        else {
            setAdd1([...add1, { text: additem, bought: false }]);
            setAdd("");
        }
    }

    function remove(i) {
        setAdd1(add1.filter((_, index) => index !== i));
    }

    function Bought(i) {
        const newList = [...add1];
        newList[i].bought = !newList[i].bought;
        setAdd1(newList);
    }

    return (
        <div className="container mt-5">
            <h1>To Do List</h1>
            <input type='text' class='me-3' value={additem} onChange={(e) => setAdd(e.target.value)} />
            <button className="btn btn-success btn-lg mb-3" onClick={add}>Add Item</button>

            {add1.map((item, i) => (
                <div key={i} class='mb-2'>
                    <span style={{ color: item.bought ? 'red' : 'black' }}>
                        {item.text}
                    </span>
                    <button class='btn btn-dark btn-lg ms-2' onClick={() => Bought(i)}>Bought</button>
                    <button class='btn btn-danger btn-lg ms-2' onClick={() => remove(i)}>Delete</button>
                </div>
            ))}
        </div>
    );
}

export default ToDoCart;
