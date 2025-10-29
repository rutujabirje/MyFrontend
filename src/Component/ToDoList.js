import React,{useState} from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function ToDo() {
    const [additem, setAdd] = useState("");
    const [add1, setAdd1] = useState([]);

    function add(){
        if(!additem){
        alert("Enter the text")
        }

        else{
            setAdd1([...add1,additem])
            setAdd("");
        }
    };

    function remove(i){
        setAdd1(add1.filter((_,index)=>index !==i));
    }

    return(
        <div>
            <h1>To Do List</h1>
            <input type='text' value={additem} onChange={(e)=>setAdd(e.target.value)} ></input><br></br><br></br>
            <button class="btn btn-success btn-lg" onClick={add}>Add Item</button><br></br><br></br>

            {add1.map((item, i) =>(
                <div key={i} class='mb-2'>
                    {item} <button class='btn btn-danger btn-lg' onClick={() => remove(i)}>Delete</button>
                </div>
            ))}
            
        </div>
    );
}

export default ToDo;