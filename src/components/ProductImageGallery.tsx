import React, { useState } from 'react';
import '../styles/ProductImageGallery.css';

interface ProductImageGalleryProps {
  images: string[];
  title: string;
}

export const ProductImageGallery: React.FC<ProductImageGalleryProps> = ({
  images,
  title,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  if (!images || images.length === 0) {
    return <div className="gallery-placeholder">No hay imágenes disponibles</div>;
  }

  return (
    <div className="image-gallery">
      <div className="main-image-container">
        <img
          src={images[selectedImageIndex]}
          alt={`${title} - imagen ${selectedImageIndex + 1}`}
          className="main-image"
        />
      </div>
      <div className="thumbnails">
        {images.map((image, index) => (
          <button
            key={index}
            className={`thumbnail ${selectedImageIndex === index ? 'active' : ''}`}
            onClick={() => setSelectedImageIndex(index)}
          >
            <img src={image} alt={`Thumbnail ${index + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
};
