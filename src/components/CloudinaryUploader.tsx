import React, { useState } from "react";
import axios from "axios";

const CLOUD_NAME = "dyjhysqzn"; // e.g. 'demo'
const UPLOAD_PRESET = "test123"; // e.g. 'react_uploads'

const CloudinaryUploader = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    setUploading(true);
    try {
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
        formData
      );
      setUploadedUrls((prev) => [res.data.secure_url, ...prev]);
    } catch (err) {
      alert("Upload failed");
      console.error(err);
    } finally {
      setUploading(false);
      setFile(null);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded">
      <h1 className="text-2xl font-bold mb-4">Cloudinary File Uploader</h1>

      <div className="flex items-center gap-4 mb-4">
        <input
          type="file"
          className="border border-gray-300 rounded px-3 py-2 w-full"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`px-4 py-2 rounded text-white ${
            uploading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {uploadedUrls.map((url, index) => (
          <div key={index} className="border rounded overflow-hidden">
            {url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
              <img src={url} alt="Uploaded" className="w-full h-auto" />
            ) : (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-blue-600 underline p-2"
              >
                View File
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CloudinaryUploader;
