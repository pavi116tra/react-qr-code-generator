import React from 'react'
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Toasterconcept = () => {
    const showToast = () => {
    toast.success("✅ Login Successful!");
  };

  const showError = () => {
    toast.error("❌ Something went wrong!");
  };
  return (
    <>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
          <h2>React Toast Example</h2>
           <button onClick={showToast}>Show Success Toast</button>
           <button onClick={showError} style={{ marginLeft: "10px" }}>Show Error Toast</button>
          <ToastContainer position="top-right" autoClose={3000} />
    </div> 
    </>
  )
}

export default Toasterconcept
