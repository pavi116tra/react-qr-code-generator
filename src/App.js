// import React from 'react';
// import {BrowserRouter,Routes,Route } from "react-router-dom";
// import Imageloader from './ImageLoader/Imageloader';

// const App = () => {
//   return (
//     <BrowserRouter>
//          <Routes>
//              <Route path="/" element={<Imageloader/>}/>
//          </Routes>
//     </BrowserRouter>
//   )
// }
// export default App;
// import React ,{Suspense,lazy}from 'react'
// // import Lazylearner from './LazyImageLoader/Lazylearner'


// const Lazylearner = lazy(()=> import ("./LazyImageLoader/Lazylearner"))
// const App = () => {
//   return (
//     <div>
//       <h1>Code with Ashwin</h1>
//       <Suspense fallback={<p>Loading....</p>}>
//          <Lazylearner/>
//       </Suspense>
//     </div>
//   )
// }

// export default App;


// import React from 'react';
// import {BrowserRouter,Routes,Route } from "react-router-dom";
// import Codecontent from './Slidermove/Codecontent';

// const App = () => {
//   return (
//     <BrowserRouter>
//          <Routes>
//              <Route path="/" element={<Codecontent/>}/>
//          </Routes>
//     </BrowserRouter>
//   )
// }

// export default App

import React from 'react';
import {BrowserRouter,Routes,Route } from "react-router-dom";
import Qrcode from './QR-Code/Qrcode';
const App = () => {
  return (
    <BrowserRouter>
   
         <Routes>
             <Route path="/" element={<Qrcode/>}/>
             
         </Routes>
    </BrowserRouter>
  )
}

export default App

// import React from 'react';
// import {BrowserRouter,Routes,Route } from "react-router-dom";
// import Usercard from './ProfileCard/Usercard';
// const App = () => {
//   return (
//     <BrowserRouter>
   
//          <Routes>
//              <Route path="/" element={<Usercard/>}/>
             
//          </Routes>
//     </BrowserRouter>
//   )
// }

// export default App

// import React from 'react';
// import {BrowserRouter,Routes,Route } from "react-router-dom";
// import Quiz from './Quiz/Quiz';
// import Front from './Quiz/Front';
// const App = () => {
//   return (
//     <BrowserRouter>
   
//          <Routes>
//              <Route path="/" element={<Front/>}/>
//              <Route path="/Quiz" element={<Quiz/>}/>
             
//          </Routes>
//     </BrowserRouter>
//   )
// }

// export default App


// import React from 'react';
// import {BrowserRouter,Routes,Route } from "react-router-dom";
// import Home from './Navigating/Home';
// import Product from './Navigating/Product';
// import About from './Navigating/About';
// import Contact from './Navigating/Contact';
// import Navbar from './Navigating/Navbar';
// const App = () => {
//   return (
//     <BrowserRouter>
//        {/* <Navbar/> */}
//          <Routes>
//              <Route path="/" element={<Home/>}/>
//              <Route path="/Product/:productname" element={<Product/>}/>
//              <Route path="/About" element={<About/>}/>
//              <Route path="/contact" element={<Contact/>}/>
//          </Routes>
//     </BrowserRouter>
//   )
// }

// export default App

// import React from 'react';
// import { BrowserRouter as Router,Routes,Route } from "react-router-dom";
// import Page1 from './Page/Page1';
// import Page2 from './Page/Page2';
 
// const App = () => {
//   return (
//     <Router>
//          <Routes>
//            <Route path="/" element={<Page1/>}/>
//            <Route path="/page2" element={<Page2/>}/>
//          </Routes>
//     </Router>
//   )
// }

// export default App



// import logo from './logo.svg';
// import './App.css';
// import Countdown from './Countdown/Countdown';
// import ContainDetail from './ShowDetail/ContainDetail';
// import CreativeSignUpForm from './SigningForm/CreativeSignUpForm';
// import Reg from './SigningForm/Reg.jsx';



// function App() {
//   return (
//     <>
//     <CreativeSignUpForm/>
//     </>
//   );
// }

// export default App;

// import React from 'react';
// import { useForm } from "react-hook-form";
// const App = () => {
//   const{register,watch}=useForm({
//     defaultValues:{FirstName:" "}
//   });
//   return (
//     <div>
//       <h3>Type something:</h3>
//       <input {...register("firstName")} placeholder="First Name" />
//       <p>Current value: {watch("firstName")}</p>
//     </div>
//   )
// }

// export default App
