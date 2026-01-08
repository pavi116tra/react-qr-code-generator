import React,{useState,useRef,useEffect} from 'react'
import "./Countdown.css";

const Countdown = () => {

    const[timer,setTimer] = useState(0);
    // const[isRunning,setIsRunning]= useState(false);
    const intervalref = useRef(null);

    const startTimer = () =>{
        // if(isRunning) return;
        // setIsRunning(true);
                            //setInterval will return id 1,2,3 like that If we normally done let id=  mean here old id will 
                            // deleted then new id will be stored ,so here useRef will store all the id 
         intervalref.current = setInterval(()=>{
            setTimer((prev)=> prev+1);
        },1000)
    }
    console.log("running ",intervalref.current)
    const stopTimer=()=>{
        clearInterval(intervalref.current);
        // setIsRunning(false);
    }
    const resetTimer=() =>{
        clearInterval(intervalref.current);// Is used to stop a timer that was startes with setInterval 
        setTimer(0);
    }
    useEffect(()=>{
        return () => clearInterval(intervalref.current)
    },[])
  return (
    <div className="content-inside">
         <div className="con">
                  <h1>Time: {timer}s</h1>
                  <div className="bt-text">
                        <button onClick={startTimer}>Start</button>
                        <button onClick={stopTimer}>Stop</button>
                        <button onClick={resetTimer}>Reset</button>
                  </div>
        </div>
    </div>
  )
}

export default Countdown