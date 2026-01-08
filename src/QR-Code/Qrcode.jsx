import React,{useState} from 'react'

import "./Qrcode.css";
const Qrcode = () => {

   const[img,setImg] = useState("");
   const[loading,setLoading]= useState(false);
   const[qrData,setQrData] = useState("joes");
   const[qrSize,setQrSize] = useState("150");

   async function generateQR(){
    setLoading(true);
    try{//The try block contains the code that might throw an error.
        const url=`https://api.qrserver.com/v1/create-qr-code/?size=${qrSize}x${qrSize}&data=${encodeURIComponent(qrData)}`;
        setImg(url);
        setQrData("");
        setQrSize("");
    }
    catch(error){//The catch block runs only if an error occurs inside the try.
        console.error("Error generating QR Code",error);
    }
    finally{
        setLoading(false);
    }
   }
  function  downloadQR(){
    fetch(img)
    .then((response)=>response.blob())//it form img to file
    .then((blob)=>{
        const link = document.createElement("a");//In file it create a new a element 
        link.href=URL.createObjectURL(blob);//it produces a temporary local URL that point to the blob in memeory
        link.download="qrcode.png";//The download attribute tells the browser: “When this link is clicked, download the resource and save it with this filename.”
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }) 
  }

  return (
    <div className='app-container'>
        <h1>QR CODE GENERATOR</h1>
        {loading && <p>Please wait...</p>}
        {img && <img src={img} className='qr-code-image'/>}
        <div>
            <label htmlFor="dataInput" className='input-label' >Data for QR code:</label>
            <input type="text" id="dataInput" value={qrData} placeholder="Enter data for QR code " onChange={(e)=>setQrData(e.target.value)} />
            <label htmlFor='sizeInput' className='input-label'>Image Size(e.g.,150):</label>
            <input type="text" id="sizeInput" value={qrSize} placeholder='Enter image size'onChange={(e)=>setQrSize(e.target.value)}/>
            <button className='generate-button' disabled={loading} onClick={generateQR} >Generate QR Code</button>
            <button className='download-button' onClick={downloadQR}>Download QR Code</button>
        </div>
    </div>
  )
}

export default Qrcode
