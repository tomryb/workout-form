import React, { useState } from "react";
import removeIcon from "../assets/remove.png";
import removeIconHover from "../assets/remove-hover.png";

interface Props {
  onFileSelect: (file: File | null) => void;
}

export default function FileUpload({ onFileSelect }: Props) {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [hovered, setHovered] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    onFileSelect(file);
  };

  const removeFile = () => {
    setSelectedFile(null);
    onFileSelect(null);
    setHovered(false);
    const input = document.getElementById(
      "fileInput"
    ) as HTMLInputElement | null;
    if (input) input.value = "";
  };

  return (
    <div className="mb-6">
      <label className="mt-2 mb-1 block text-base font-normal">Photo</label>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById("fileInput")?.click()}
        className={`w-full max-w-[426px] h-[96px] rounded-lg flex items-center justify-center border px-3 cursor-pointer
          ${
            dragOver
              ? "border-2 border-primary"
              : "border border-border-default"
          } bg-white relative`}
      >
        {selectedFile ? (
          <div className="flex items-center justify-center w-full px-2">
            <span className="truncate mr-1">{selectedFile.name}</span>
            <img
              src={hovered ? removeIconHover : removeIcon}
              alt="remove"
              className="w-6 h-6 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                removeFile();
              }}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            />
          </div>
        ) : (
          <div className="flex flex-row gap-2">
            <span className="text-primary underline">Upload a file</span>
            <span className="text-gray-500">or drag and drop here</span>
          </div>
        )}
      </div>
      <input
        type="file"
        id="fileInput"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
