// image-compression/imageConfig.js

export const imageConfig = {
  title: "Image Compressor",

  description: "Drop images, pick a level, download.",

  accept: "image/*",

  multiple: true,

  fileType: "image",

  presetsEndpoint: "/api/file/compress/presets/image",

  compressionEndpoint: "/api/file/compress",
};