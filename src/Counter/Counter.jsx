import React,{useState} from 'react';
import "./Counter.css";
const Counter = () => {
  const [count,setcount] = useState(0);
  return (
    <div className="whole">
         <div className="whole-inside">
             <h2>Count: {count}</h2>
            <div className="butoon">
               <button className="incre" onClick={()=> setcount(count+1)}>Increment</button>
               <button className="Decre" onClick={()=> setcount(count-1)}>Decrement</button>
               <button className="Reset"  onClick={()=> setcount(0)} >Reset</button>
            </div>
         </div>
      </div>
      
    
  )
}

export default Counter