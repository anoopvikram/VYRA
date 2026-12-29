import { useState } from "react";

export default function ImageGallery({ images = [], productName }) {
  const uniqueImages = [...new Set(images.filter(Boolean))];
  const [selectedImage, setSelectedImage] = useState(null);
  const displayedImage = uniqueImages.includes(selectedImage) ? selectedImage : uniqueImages[0];

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex aspect-square min-w-0 items-center justify-center overflow-hidden rounded-xl bg-white/5 border border-white/10 sm:rounded-2xl">
        {displayedImage ? <img src={displayedImage} alt={productName} className="h-full w-full object-contain p-4 sm:p-8" /> : <span className="text-sm text-white/50">No image available</span>}
      </div>
      {uniqueImages.length > 1 && (
        <div className="flex min-w-0 flex-wrap gap-2">
          {uniqueImages.map((img, index) => (
            <button type="button" key={img} aria-label={`View image ${index+1} of ${productName}`} aria-pressed={displayedImage === img} onClick={() => setSelectedImage(img)}
              className={`size-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white/5 sm:size-20 ${displayedImage === img ? "border-white" : "border-white/10 hover:border-white/40"}`}>
              <img src={img} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
