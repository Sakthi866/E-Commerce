import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/js/bootstrap.js"
import Signup from "./Auth/signup.jsx";
import Signin from "./Auth/signin.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StateManagement } from "./store/store.js";
import Home from './components/Home.jsx'
import AllProducts from "./components/All.jsx";
import Earbuds from "./components/EarBuds.jsx";
import Watches from "./components/Watches.jsx";
import Shirts from "./components/Shirts.jsx";
import Mobiles from "./components/Mobiles.jsx";
import Perfumes from "./components/Perfumes.jsx";
import ProductDescription from "./SubComponent/Description.jsx";
import Cart from "./SubComponent/cart.jsx";
import Feedback from "./option/feedback.jsx";
import Help from "./option/Help.jsx";
import CustomerService from "./option/CustomerService.jsx";
import Shoes from "./components/shoes.jsx";


function App() {
 
  // const AuthStatus = StateManagement((state) => state.AuthStatus);

 

  return (
    <BrowserRouter>
    <Home/>

      <Routes>
       
       <Route path="/" element={<AllProducts/>}></Route>
        <Route path="/perfumes" element={<Perfumes/>}></Route>
        <Route path="/earbuds" element= {<Earbuds/>}></Route>
        <Route path="/shoes" element={<Shoes/>}></Route>
        <Route path="/shirts" element={<Shirts/>}></Route>
        <Route path="/watches" element={<Watches/>}></Route> 
        <Route path="/mobiles" element={<Mobiles/>}></Route> 
        <Route path="/description/:id" element={<ProductDescription/>}></Route>
        <Route path="/cart" element={  <Cart/> }></Route>
        <Route path= "/feedback" element={<Feedback/>}></Route>
        <Route path="/help" element={<Help/>}></Route> 
        <Route path="/customerservice" element={<CustomerService/>}></Route>
{/* 
        <Route path="/" element={AuthStatus ? <Home/> : <Signin/>}></Route> */}
        <Route path="/signup" element={<Signup/>}></Route>
       <Route path="/signin" element = {<Signin/>}></Route> 

      </Routes>
    </BrowserRouter>
  
  );
}

export default App;
