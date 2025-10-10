import React from 'react';

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

const Nav = () => {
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
        </div>
    )
}

export default Nav;