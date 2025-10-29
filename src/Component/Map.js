import React from "react";

import bootstrap from 'bootstrap/dist/css/bootstrap.min.css';

function NameList() {
  const names = ["Rutuja", "Sharvi", "Kranti"];

  return (
    <div>
      <h2>Names List</h2><br/>
      <ul class='list-unstyled'>
        {names.map((name, index) => (
          <strong><p key={index}>{name}</p></strong>
        ))}
      </ul>
    </div>
  );
}

export default NameList;
