import React,{useState} from 'react';
import "./Codecontent.css";
import boy5 from "./../assets/boy5.jpeg";
import girl1  from "./../assets/girl1.jpeg";
import boy4 from "./../assets/boy4.jpeg";

const Codecontent = () => {
     const a=[girl1,boy5,boy4];
     const[change, setchange]= useState(0);

    const nextImage=(()=>(
       setchange((prevIndex) =>
            prevIndex ===  a.length - 1 ? 0: prevIndex + 1
         )
    ))
  const prevImage=(()=>(
      setchange((prevIndex)=>
           prevIndex === 0 ?a.length-1: prevIndex-1
    )  
  ))


  return (
    
        <div className='image-content'>
        <div className='image-center'>
        <button className="nav-btn-left" onClick={prevImage}>❮</button>
         <img src={a[change]} className='img-slider'/>
         <button className="nav-btn-right" onClick={nextImage} >❯</button>
        </div>

        </div>
    
  )
}

export default Codecontent
