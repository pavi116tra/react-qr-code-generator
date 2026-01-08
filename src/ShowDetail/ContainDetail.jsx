import React from 'react'
import Showingdetail from './Showingdetail'
import "./ContainDetail.css";
const ContainDetail = () => {

    const items=[
        {
            title:"Javascript Basics",
            content:"Learn Variables, functions , and loops in Javascript."
        },

        {
            title:"React.js Overview ",
            content:"Understand components, state, and props in React."
        },
        {
            title:"Node.js",
            content:"Basics of server-side development with Node.js ."
        },
        {
            title:"Full-stack Development",
            content:"Build full-stack apps with React and Noode.js ."
        }
    ]
  return (
    <div className='app-css'>
      <Showingdetail items={items}/>
    </div>
  )
}

export default ContainDetail