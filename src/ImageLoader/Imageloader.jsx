


import React,{useState,useEffect} from 'react';
import axios from 'axios';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';


const Imageloader=()=>{

    const url="https://api.unsplash.com/search/photos?query=london&client_id=--cRZJfcoa5lvxKchxnlre4yTWPjCHMU4LGkb8ySWDQ";

    const[images,setImages]= useState([]);

    const getImages=()=>{
        axios.get(url).then((res)=>{
            console.log(res.data.results)
            setImages(res.data.results)
        })
    }
    useEffect(()=>{
        getImages()
    },[])

    return (
        <div className='img-container'>
          {
            images.map(image=>{
              return(
              <LazyLoadImage 
              effect='blur'
              src={image.urls.regular} 
              alt={image.alt_description} 
              key={image.id}
              
              />
        )})
          }
          </div>
    )
}
export default Imageloader;