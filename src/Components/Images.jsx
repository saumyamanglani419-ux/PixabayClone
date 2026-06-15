import React, { useContext } from "react";
import PixabayContext from "../Contexts/PixabayContext";

const Images = () => {
  const { imageData } = useContext(PixabayContext);

  return (
    <div className="container my-5">
      <div className="flex">
        {imageData.map((image) => (
          <div key={image.id}>
            <div className="item">
              <img src={image.largeImageURL} alt="loading" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Images;