import React, { useState } from "react";
import "./imagecompression.scss";
import { Link } from "react-router";


const ArrowBackwardIcon = () => (
  <svg
    className="hero__arrow"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M20 12H5m6 6-6-6 6-6" />
  </svg>
);
const ArrowForwardIcon = () => (
  <svg
    className="hero__arrow"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

const ImageCompression = () => {

const [File,setFile] = useState(null);


const handleFileupload = (e)=>{
        e.preventDefault();
        console.log(e.target.files[0])
        const file = e.target.files[0]
        setFile(file)
}







  return (
    <div className="container">
      <Link className="Navigation-btn" to={"/"}>
        {" "}
        <ArrowBackwardIcon /> ALL COMPRESSION TOOLS
      </Link>
      <h1 className="hero_title">
        <span className="title-one">Image Compressor.</span>
        <span className="title-two">Drop files, pick a level, download.</span>
      </h1>
      <span className="seprate_line"></span>
      <div className="dropzone-container">
         {
          File == null ? (   <div className="file-area">
         <label className="upload-btn" htmlFor="file-upload">
          <span className="file-upload-icon">
            
            <svg
              className="tool-card__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E85D44"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 3h9l5 5v13H5z" />
              <path d="M14 3v5h5" />
              <path d="M12 18v-7" />
              <path d="m9 14 3-3 3 3" />
            </svg>
          </span>
          <h2>Drop images here or click to browse</h2>
          <p>PNG · JPG · WEBP · AVIF · 100% browser-local</p>
          <span className="file-select-btn">SELECT FILES <ArrowForwardIcon/></span>
        </label>
        <input onChange={handleFileupload} id="file-upload" hidden type="file" />
        </div>) : (<div className="controllers">
                 <div className="controller-top">
                   <span className="File">
                    File
                   </span>
                   <span className="back-to-dropbox">
                      <ArrowBackwardIcon/> CHANGE FILES
                   </span>
                 </div>
                 <span className="seprate_line"></span>
                 <div className="compression-headline">
                    <h3>COMPRESSION LEVEL</h3>
                     <p>High . Strong size reduction</p>
                 </div>

        </div>)
         }
     
        
      </div>
      <span className="seprate_line"></span>
    </div>
  );
};

export default ImageCompression;
