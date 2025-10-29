import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const Radio = () => {
    return (
        <div>
            <nav class="navbar navbar-expand-sm bg-dark p-3">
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

            <div class="bg-info p-5">
                
                <h1 class="text-danger">Radio Button Form</h1>
                <h4 class="pt-3">Choose one from below</h4>
                <div class="pt-3">
                    <input class="ms-3" type="radio" id="female" name="gender" value="female" />
                    <strong><label for="Female">Female</label></strong>
                    <input class="ms-4" type="radio" id="female" name="gender" value="male" />
                    <strong><label for="Male">Male</label></strong>
                    <input class="ms-4" type="radio" id="Other" name="gender" value="other" />
                    <strong><label for="Other">Other</label></strong>
                </div>
               
            </div>
            
        </div>
    )
}

export default Radio;
