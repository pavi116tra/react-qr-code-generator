import React from 'react'
import {useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";

const Page1 = () => {
    const navigate = useNavigate();
  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
        <h1>This is Page1</h1>
        <button onClick={()=>navigate("/page2")}> Go To Page 2 </button>// it a dynamic it work with the condition also
        <Link to="/page2">Go to Page 2</Link> // it is static it work only for static pages 

        

    </div>
  );
}

export default Page1;
