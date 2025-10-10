import React from "react";
import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const Form = () => {
    return (
         <div>
            <nav class="navbar navbar-expand-sm bg-dark">
                <div class="container-fluid">
                    
                    <ul class="navbar-nav">
                        <li class="nav-item">
                            <a class="nav-link text-light" href="/form">Feedback</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-light" href="/drop">DropDown</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link text-light" href="/radio">Radio Button</a>
                        </li>
                    </ul>
                </div>

            </nav>
        
        <div class="text-center bg-info p-5">
            <h1 class="text-danger">Feedback</h1>
            <h4 class="pt-3"> Fill the below form. </h4>
             
            <form class="pt-4">          
              <strong><label>Name : </label> </strong>
                <input type="text" name="name"/>
                <br/><br/>
               <strong><label>Email : </label> </strong> 
                <input type="email" name="email"/>
                <br/><br/>
                <strong><label>Contact : </label> </strong> 
                <input type="int" name="contact"/>
                <br/><br/>
               <strong> <label> Address : </label> </strong>
                <textarea name="message"></textarea>
                <br/><br/>
                <button type="button" class="btn btn-success">submit</button>
                <button type="button" class="btn btn-danger ms-3">Cancel</button>
                 
            </form>
        </div>
        </div>
    )
}

export default Form;