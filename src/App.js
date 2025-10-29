import logo from './logo.svg';
import './App.css';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';

import Form from "./Feedback/form";
import Drop from './DropDown/Drop';
import Radio from './Radio/RadioBtn';
import Nav from './NavBar/nav';
import Demo from './Demo/Demo';
import Counter from './Counter/Count';
import Color from './Component/Color';
import Arithmatic from './Component/Arithmatic';
import AccProps from './Component/AccProps';
import ToDo from './Component/ToDoList';
import AccProps2 from './Component/AccProps2';
import ToDoCart from './Component/ShoppingCart';
import Object from './Component/Object';
import InputObject from './Component/InputObject';
import ObjectProp2 from './Component/ObjectProp2';
import NameList from './Component/Map';
import Shop from './Component/Shoping';
import InputName from './Component/InputName';
import Course from './Component/ChCourse';
import Profile from './Component/Profile';
import Toggle from './Component/Toggle';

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
          <Route path='/color' element={<Color/>}/>
          <Route path='/arithmatic' element={<Arithmatic/>}/>
          <Route path='/props' element={<AccProps/>}/>
          <Route path='/todo' element={<ToDo/>}/>
          <Route path='/props2' element={<AccProps2/>}/>
          <Route path='/cart' element={<ToDoCart/>}/>
          <Route path='/object' element={<Object/>}/>
          <Route path='/input' element={<InputObject/>}/>
          <Route path='/objprop' element={<ObjectProp2/>}/>
          <Route path='/map' element={<NameList/>}/>
          <Route path='/shop' element={<Shop/>}/>
          <Route path='/name' element={<InputName/>}/>
          <Route path='/course' element={<Course/>}/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='/toggle' element={<Toggle/>}/>

        </Routes>

      </div>
    </Router>
  );
}

export default App;
