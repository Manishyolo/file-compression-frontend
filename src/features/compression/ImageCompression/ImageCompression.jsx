import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import "./imagecompression.scss";
import axios from "axios";

const compressionLevels = [
  {
    value: "Low",
    label: "Low",
    description: "Minimal compression, maximum detail",
    quality: 0.92,
  },
  {
    value: "Medium",
    label: "Medium",
    description: "Balanced size and clarity",
    quality: 0.82,
  },
  {
    value: "High",
    label: "High",
    description: "Strong size reduction",
    quality: 0.72,
  },
  {
    value: "VeryHigh",
    label: "Very High",
    description: "Aggressive optimization",
    quality: 0.6,
  },
  {
    value: "Ultra",
    label: "Ultra",
    description: "Near-minimum file size",
    quality: 0.45,
  },
  {
    value: "Psycho",
    label: "Psycho",
    description: "Maximum shrink",
    quality: 0.3,
  },
];

const ArrowBackwardIcon = () => (
  <svg
    className="image-compression__arrow"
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
    className="image-compression__arrow"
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

const formatFileSize = (bytes) => {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const ImageCompression = () => {
  const [files, setFiles] = useState([]);
  const [selectedLevel, setSelectedLevel] = useState(
    compressionLevels[1].value,
  );
  const [compressionLevels,setcompressionLevels] = useState([]);
  const [fileError, setFileError] = useState("");
  const [compressionError, setCompressionError] = useState("");
  const [downloadMessage, setDownloadMessage] = useState("");
  const [isCompressing, setIsCompressing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
   
  useEffect(()=>{
     fetchPresetsOptions();
  },[])

  const fetchPresetsOptions = async()=>{
    const {data} = await axios.get("http://localhost:3000/api/file/compress/presets/image");
    const {imagePresets} = data;
    const Levels = Object.entries(imagePresets).map(([key,value])=>{
              return { 
                 label:key,
                 description:value.description,
              }
    })

    setcompressionLevels(Levels);
    console.log(Object.entries(imagePresets).map(([key,value])=>{
              return { 
                 label:key,
                 description:value.description,
              }
    }))
  }
  const addFiles = (fileList) => {
    const selectedFiles = Array.from(fileList ?? []);
    const imageFiles = selectedFiles.filter((file) =>
      file.type.startsWith("image/"),
    );
    console.log(selectedFiles);
    console.log(imageFiles);
    setFileError(
      imageFiles.length === selectedFiles.length
        ? ""
        : "Only image files can be added.",
    );
    setCompressionError("");
    setDownloadMessage("");

    if (imageFiles.length > 0) {
      setFiles(imageFiles);
    } else if (selectedFiles.length > 0) {
      setFiles([]);
    }
  };

  const handleCompress = async () => {
    try {
      setIsCompressing(true);

      const compressedResults = await Promise.all(
        files.map(async (file) => {
          const formdata = new FormData();

          formdata.append("CompressionLevel", selectedLevel);
          formdata.append("file", file);

          const response = await axios.post(
            "http://localhost:3000/api/file/compress",
            formdata,
          );

          return response.data.file;
        }),
      );
      console.log(compressedResults);
      compressedResults.map(async ({ filename, fileurl }) => {
        console.log(filename, fileurl);
        await downloadFile(fileurl, filename);
      });
    } catch (error) {
      console.log(error);
    } finally {
      setIsCompressing(false);
    }
  };

  const downloadFile = async (fileUrl, filename) => {
    try {
      // 1. Request image from ImageKit
      const response = await axios.get(fileUrl, {
        responseType: "blob",
      });

      // 2. Create temporary URL
      const blobUrl = window.URL.createObjectURL(response.data);

      // 3. Create anchor element
      const link = document.createElement("a");

      // 4. Set download URL and filename
      link.href = blobUrl;
      link.download = filename;

      // 5. Trigger download
      document.body.appendChild(link);
      link.click();

      // 6. Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      setCompressionError("Unable to download image.");
    }
  };
  const resetSelection = () => {
    setFiles([]);
    setFileError("");
    setCompressionError("");
    setDownloadMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const totalSize = files.reduce((total, file) => total + file.size, 0);

  return (
    <main className="image-compression">
      <Link className="image-compression__back-link" to="/">
        <ArrowBackwardIcon />
        <span>ALL COMPRESSION TOOLS</span>
      </Link>

      <h1 className="image-compression__title">
        <span>Image Compressor.</span>
        <span>Drop files, pick a level, download.</span>
      </h1>

      <section
        className="image-compression__workspace"
        aria-label="Image compression"
      >
        <div className="image-compression__panel">
          {files.length === 0 ? (
            <div className="image-compression__dropzone-wrap">
              <input
                ref={fileInputRef}
                className="image-compression__file-input"
                id="image-compression-upload"
                type="file"
                accept="image/*"
                multiple
                onChange={(event) => addFiles(event.target.files)}
              />
              <label
                className={`image-compression__dropzone${
                  isDragging ? " image-compression__dropzone--dragging" : ""
                }`}
                htmlFor="image-compression-upload"
                onDragOver={(event) => {
                  event.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(event) => {
                  event.preventDefault();
                  setIsDragging(false);
                  addFiles(event.dataTransfer.files);
                }}
              >
                <span
                  className="image-compression__upload-icon"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M5 3h9l5 5v13H5z" />
                    <path d="M14 3v5h5m-7 10v-7m-3 3 3-3 3 3" />
                  </svg>
                </span>
                <span className="image-compression__dropzone-title">
                  Drop images here or click to browse
                </span>
                <span className="image-compression__dropzone-formats">
                  PNG · JPG · WEBP · AVIF · 100% browser-local
                </span>
                <span className="image-compression__select-files">
                  SELECT FILES <ArrowForwardIcon />
                </span>
              </label>
              {fileError && (
                <p className="image-compression__error" role="alert">
                  {fileError}
                </p>
              )}
            </div>
          ) : (
            <div className="image-compression__controls">
              <div className="image-compression__file-summary">
                <div
                  className="image-compression__file-list"
                  aria-live="polite"
                >
                  <span className="image-compression__file-count">
                    {files.length} {files.length === 1 ? "image" : "images"}{" "}
                    selected
                  </span>
                  {files.map((file, index) => (
                    <span
                      className="image-compression__file-chip"
                      key={`${file.name}-${index}`}
                    >
                      {file.name}
                    </span>
                  ))}
                </div>
                <button
                  className="image-compression__change-files"
                  type="button"
                  onClick={resetSelection}
                >
                  <ArrowBackwardIcon />
                  CHANGE FILES
                </button>
              </div>

              <div className="image-compression__level-heading">
                <h2>COMPRESSION LEVEL</h2>
                <p>
                  {compressionLevels.find(
                    (level) => level.value === selectedLevel,
                  )?.description ?? "Choose a compression level"}
                </p>
              </div>

              <div
                className="image-compression__levels-grid"
                role="group"
                aria-label="Compression level"
              >
                {compressionLevels.map((level) => (
                  <button
                    className={`image-compression__level${
                      selectedLevel === level.value
                        ? " image-compression__level--selected"
                        : ""
                    }`}
                    key={level.value}
                    type="button"
                    aria-pressed={selectedLevel === level.value}
                    onClick={() => setSelectedLevel(level.value)}
                  >
                    {level.label}
                  </button>
                ))}
              </div>

              <div className="image-compression__batch-summary">
                <span>
                  {files.length} {files.length === 1 ? "file" : "files"} ·{" "}
                  {formatFileSize(totalSize)}
                </span>
                {fileError && (
                  <p className="image-compression__error" role="alert">
                    {fileError}
                  </p>
                )}
              </div>
              <div className="image-compression__actions">
                <div className="image-compression__feedback" aria-live="polite">
                  {compressionError && (
                    <p className="image-compression__error" role="alert">
                      {compressionError}
                    </p>
                  )}
                  {downloadMessage && (
                    <p className="image-compression__success">
                      {downloadMessage}
                    </p>
                  )}
                </div>
                <button
                  className="image-compression__compress-button"
                  type="button"
                  onClick={handleCompress}
                >{
                  isCompressing ? (<span>COMPRESSING IN PROGRESS</span>) : ( <span>COMPRESS AND DOWNLOAD</span>)
                }
                 
                  <ArrowForwardIcon />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default ImageCompression;
