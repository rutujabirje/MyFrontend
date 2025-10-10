import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';

import Form from "./Feedback/form";
import Drop from './DropDown/Drop';
import Radio from './Radio/RadioBtn';
import Nav from './NavBar/nav';
import Demo from './Demo/Demo';
import Counter from './Counter/Count';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/form" element={<Form/>}/>
          <Route path="/drop" element={<Drop/>}/>
          <Route path="/radio" element={<Radio/>}/>
          <Route path="/nav" element={<Nav/>}/>
          <Route path='/Demo' element={<Demo/>}/>
          <Route path='/count' element={<Counter/>}/>

        </Routes>

      </div>
    </Router>
  );
}

export default App;
