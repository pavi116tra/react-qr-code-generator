import React from 'react';
import girl1  from "./../assets/girl1.jpeg";
import girl2 from "./../assets/girl2.jpeg";
import girl3 from "./../assets/girl3.jpeg";
import boy4 from "./../assets/boy4.jpeg";
import boy5 from "./../assets/boy5.jpeg";
import "./Usercard.css";

const userData=[
    {
        name:"sia",
        city:"London",
        description:"Front-end Developer",
        skills:["UI/UX" ,"Front End Developer","HTML","CSS","Javascript","React","Node"],
        online:false,
        profile:girl1
    },
     {
    name: "Sophia",
    city: "New York",
    description: "Full Stack Developer",
    skills: ["MERN Stack", "MongoDB", "Express", "React", "Node", "API Integration"],
    online: true,
    profile: girl2,
  },
  {
    name: "Olivia",
    city: "Toronto",
    description: "UI/UX Designer",
    skills: ["Figma", "Adobe XD", "Prototyping", "Wireframing", "User Research"],
    online: false,
    profile: girl3,
  }

]
function User(props){
    return (
     <div className='card-container'>
        <div className='cont'>
            <div className='sp'>
                  <span className={props.online?'pro-online': "pro-offline"}>{props.online?"ONLINE":"OFFLINE"}</span>
            </div>
             <img src={props.profile} alt="user"/>
             <h3>{props.name}</h3>
             <h3>{props.city}</h3>
             <p>{props.description}</p>
             <div className='buttons'>
                <button  className='primary'>Message</button>
                <button className='primary outline'>Following</button>
            </div>
            <div className='skills'>
                 <h6>Skills</h6>
                 <ul>
                    {props.skills.map((skill,index)=>(
                       <li key={index}>{skill}</li>
                    ))}
                </ul>
            </div>
         </div>
     </div>
    );
}    


const Usercard = () => {
  return (
    <div className='class-wrapper'>
    {
        userData.map((user,index)=>(
            <User key={index} 
            name={user.name}
            city={user.city}
            description={user.description}
            online={user.online}
            profile={user.profile}
            skills={user.skills}
            />
        ))
    }
    </div>
  )
}

export default Usercard

    //   <User name="James" city="NewYork" description="Front-end developer" skills={["UI/UX","Front End Developer","CSS","Javascript","React js"]} online={true} profile="girl2"/>;