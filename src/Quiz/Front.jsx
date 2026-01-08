import React from "react";
import { useNavigate } from "react-router-dom";
import "./Front.css";

const Front = () => {
  const navigate = useNavigate();

//   const startQuiz = () => {
//     navigate("/Quiz"); // This routes to the Quiz component path in your App.js
//   };

  return (
    <div className="front-container">
      <div className="front-content">
        <h1>Welcome to the Quiz App</h1>
        <p>Test your knowledge and have fun!</p>
        <button className="start-btn" onClick={()=>navigate("/Quiz")}>
          Start Quiz
        </button>
      </div>
    </div>
  );
};

export default Front;
