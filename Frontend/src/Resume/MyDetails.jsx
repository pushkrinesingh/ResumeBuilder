import React, { useState, useEffect, useContext } from "react";
import { inputContext } from "./Main";
import { useParams } from "react-router-dom";

function MyDetails() {
  const { id } = useParams();
  const {
    email,
    setEmail,
    name,
    setName,
    role,
    setRole,
    totalExp,
    setTotalExp,
    image,
    setImage,
  } = useContext(inputContext);

  const [preview, setPreview] = useState(null);

  // Create and clean up object URL to prevent memory leaks
  useEffect(() => {
    if (image && image instanceof File) {
      const objectUrl = URL.createObjectURL(image);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }
    setPreview(null);
  }, [image]);

  function handleChangeImage(e) {
    if (e.target.files.length !== 0) {
      setImage(e.target.files[0]);
    }
  }

  return (
    <div className="flex gap-[1.3rem] flex-col">
      <div className="flex gap-[2rem]">
        <label>Upload Photo</label>
        <input type="file" accept="image/*" onChange={handleChangeImage} />
        {preview && (
          <img
            className="w-[10rem] h-[10rem] object-cover rounded"
            src={preview}
            alt="Uploaded Preview"
          />
        )}
      </div>

      <div className="flex gap-[4rem]">
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          className="py-[3px] w-[10rem] md:w-auto md:py-0 md:border-2 md:border-gray-500 rounded-sm px-5"
        />
      </div>
      <div className="flex gap-[4rem]">
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="border-2 w-[10rem] md:w-auto border-gray-500 rounded-sm px-5"
        />
      </div>
      <div className="flex gap-[4.5rem]">
        <label>Role</label>
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          type="text"
          className="border-2 border-gray-500 rounded px-5 w-[6rem]"
        />
      </div>
      <div className="flex gap-[2.4rem]">
        <label>Total Exp:</label>
        <input
          value={totalExp}
          onChange={(e) => setTotalExp(e.target.value)}
          type="text"
          className="border-2 border-gray-500 rounded px-5 w-[6rem]"
        />
      </div>
    </div>
  );
}

export default MyDetails;