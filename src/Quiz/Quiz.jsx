import React,{useState,useRef} from 'react'
import "./Quiz.css";
import {useNavigate} from "react-router-dom";
import {data}  from "../assets/data";
const Quiz = () => {
    
     const navigate = useNavigate();

    let[index,setIndex] = useState(0);//current question index
    let[question,setQuestion] = useState(data[index]);//current question object initialized as data[index]
    let[lock,setLock] = useState(false);//boolean that prevents answering the same question multiple times
    let [score,setScore] = useState(0);//integer number of correct answers
    let[result,setResult] =useState(false);// boolean showing quiz finished screen 

    let Option1 = useRef(null);
    let Option2 = useRef(null);
    let Option3 = useRef(null);
    let Option4 = useRef(null);
    let option_array =[Option1,Option2,Option3,Option4];
    //  index:          0        1       2      3
    //question.ans:     1        2       3      4

     const checkAns=(e,ans)=>{
          if(lock===false)
          {
            if(question.ans===ans)
            {
                e.target.classList.add("correct");
                setLock(true);
                setScore(prev=>prev+1);
            }
            else{
                e.target.classList.add("wrong");
                setLock(true);
                option_array[question.ans-1].current.classList.add("correct");
            }
          }
     }

    const next=()=>
    {
        if(lock===true){
            //indexstart at 0 so that in length -1 
            if(index===data.length-1){
                setResult(true);
                return 0; 
            }
            setIndex(++index);
            setQuestion(data[index]);
            setLock(false);
            //once you already render the option_array then I show everytime so to remove it when people touch refresh that time it 
            // remove then you can store freshly for this they add it these line below 
            // it remove the classname from li tag 👉 So this code resets all the <li> options by removing "wrong" and "correct" classes.
            //map -->normally transforms an array into a new array 
            option_array.map((option)=>{
                option.current.classList.remove("wrong");
                option.current.classList.remove("correct");
                return null;
            })
        }

    }
    const reset=()=>{
        setIndex(0);
        setQuestion(data[0]);
        setScore(0);
        setLock(false);
        setResult(false);
        navigate("/")
    }
  return (
    <div className='container'> 
       <div className='container-content'>
            <h1>Quiz App</h1>
            <hr/>
            {
            result?<></>:<>
             {/* this all are firstly declared as index:0   so this is accessed like 0 index la question na it contain all the data from it we take the question */}
            <h2>{index+1}.{question.question}</h2>
            <ul>
                 <li ref={Option1} onClick={(e)=>{checkAns(e,1)}}>{question.option1}</li>
                 <li ref={Option2} onClick={(e)=>{checkAns(e,2)}}>{question.option2}</li>
                 <li ref={Option3}  onClick={(e)=>{checkAns(e,3)}}>{question.option3}</li>
                 <li ref={Option4}  onClick={(e)=>{checkAns(e,4)}}>{question.option4}</li>
            </ul>
            <div className='bt'>
                <button onClick={next} className='next-bt'>Next</button>
            </div>
            <div className='index'>{index+1} of {data.length} questions</div></>}
             {result?<>
             <h2>You Scored {score} out of {data.length}</h2>
            <button onClick={reset} className='rs'>Reset</button>
            </>
            : <></>}
             
            
       </div>
    </div>
  );
}

export default Quiz;
