import React,{useState} from 'react'
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import "./Showingdetail.css";

const Showingdetail = ({items}) => {

    const [openIndex,setOpenIndex]= useState(null);

    if(!Array.isArray(items)|| items.length===0)
    { 
        return <div className="mess">No items available</div>
    }
     function handleClick(index){
        setOpenIndex((preIndex)=>(preIndex===index ? null: index));
     }
  return (
    <div className='accordion-container'>
        {
          items.map((item,index)=>(
              <div key={index} className='accorion-item'>
                    <div className='accordion-title' onClick={()=> handleClick(index)}>
                         <span>{item.title}</span>
                         <span >
                              {openIndex === index? <FaChevronUp/> : <FaChevronDown/>}
                         </span>
                     </div>
                   {
                      openIndex=== index &&( <div className='accordion-content'>{item.content}</div>)
                   }
                 </div>
            ))
        }
    </div>
  )
}

export default Showingdetail