import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const Drop = () => {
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
        <div class="dropdown bg-info p-5">
            <h1 class="text-danger">DropDown Form</h1>
            <h4 class="pt-4">Select the qualification from following.</h4>
            <button type="button" class="btn btn-primary"  data-bs-toggle="dropdown">
                <select>
                    <option>Select</option>
                    <option>BCA</option>
                    <option>MCA</option>
                    <option>BCS</option>
                    <option>B.Tech</option>
                    <option>M.Tect</option>
                </select>

            </button>
            </div>
        </div>
    )
}

export default Drop;