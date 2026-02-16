"use client";
import { useRef, useState } from "react";
import classes from "./image-picker.module.css";
import Image from "next/image";

export default function ImagePicker({ label, name}) {
  const imageInputRef=useRef();
  const [image, setImage] = useState(null);

  const handlePickImage = () => {
    imageInputRef.current.click();
  };
  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (!file) {
      setImage(null);
      return;
    }
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <div className={classes.picker}>
      <label htmlFor={name}>{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {!image && <p>No image picked yet</p>}
          {image && <Image src={image} alt="Picked" fill />}
        </div>
        <input
          className={classes.input}
          type="file"
          id={name}
          name={name}
          accept="image/png, image/jpg, image/jpeg"
          ref={imageInputRef}
          onChange={handleImageChange}
          required
        />
        <button type="button" className={classes.button} onClick={handlePickImage}>Pick Image</button>
      </div>
    </div>
  );
}
