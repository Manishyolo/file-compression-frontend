import React from 'react'
import "./imagecompression.scss"; 
import { Link } from 'react-router';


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

const ImageCompression = () => {
  return (
    <div className='container'>
      <Link className='Navigation-btn' to={"/"}> <ArrowBackwardIcon/> ALL COMPRESSION TOOLS</Link>
       <h1 className='hero_title'>
        <span className='title-one'>Image Compressor.</span>
        <span className='title-two'>Drop files, pick a level, download.</span>
       </h1>
       <span className='seprate_line'></span>
       <div className="dropzone-container">
              <input className='file-selector' type="file" />
       </div>
        <span className='seprate_line'></span>
    </div>
  )
}

export default ImageCompression