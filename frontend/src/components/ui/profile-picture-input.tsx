"use client";

import { useState, useRef, useEffect } from "react";
import { Pencil } from "lucide-react";

type Props = {
  acceptTypes: string[];
  onChange: (file: File | null) => void;
  className?: string;
  required: boolean;
  id?: string;
  label?: string;
  maxSize?: number;
  value?: string | null; // 🔹 new prop for saved image URL
  h_size?: string;
  w_size?: string;
};

const ProfilePictureInput = (props: Props) => {
  const [image, setImage] = useState<string | null>(props.value || null);
  const [message, setMessage] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const acceptTypes = props.acceptTypes.join();

  // 🔹 Update displayed image when the saved image (props.value) changes
  useEffect(() => {
    if (props.value && props.value !== image) {
      setImage(props.value);
    }
  }, [props.value]);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    callback: (data: File | null, preview?: string) => void
  ): void => {
    const file = e.target.files?.[0];
    if (!file) return;

    // validate type
    if (!props.acceptTypes.some((type) => type === file.type)) {
      e.target.value = "";
      setMessage(`'${file.type}' is invalid. Allowed: ${props.acceptTypes.join(", ")}`);
      callback(null);
      return;
    }

    // validate size (2MB limit)
    const limitSize = props.maxSize || 2 * 1024 * 1024;
    if (file.size > limitSize) {
      e.target.value = "";
      setMessage(`Your file exceeds the size limit of 2MB`);
      callback(null);
      return;
    }

    // create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      const preview = reader.result as string;
      setImage(preview);
      callback(file, preview);
    };
    reader.readAsDataURL(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`relative w-32 h-32 justify-center mx-auto ${props.className || ""}`}>
      {/* Profile picture circle */}
      <div className="w-full h-full rounded-full overflow-hidden border border-gray-200 bg-gradient-to-b from-gray-100 to-gray-300">
        {image ? (
          <img
            src={image}
            alt="Profile"
            className={`object-cover w-full h-full`}
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500 text-sm">
            No image
          </div>
        )}
      </div>

      {/* Edit button */}
      <button
        type="button"
        onClick={handleClick}
        className="absolute bottom-1 right-1 bg-darkBlue hover:bg-extraDarkBlue text-white rounded-full p-2 shadow-lg"
      >
        <Pencil size={16} />
      </button>

      {/* Hidden file input */}
      <input
        type="file"
        accept={acceptTypes}
        ref={fileInputRef}
        onChange={(e) => handleImageChange(e, props.onChange)}
        className="hidden"
      />

      {message && (
        <p className="text-xs text-red-500 mt-1 text-center">{message}</p>
      )}
    </div>
  );
};

export default ProfilePictureInput;
