import { useState } from "react";
import { Heart, X } from "lucide-react";
import photo1 from "@/assets/photo1.jpg";
import photo2 from "@/assets/photo2.jpg";
import photo3 from "@/assets/photo3.jpg";
import photo4 from "@/assets/photo4.jpg";
import photo5 from "@/assets/photo5.jpg";
import photo6 from "@/assets/photo6.jpg";

const photos = [
  { src: photo1, caption: "Absolutely stunning ✨" },
  { src: photo2, caption: "That adorable face 💕" },
  { src: photo3, caption: "So beautiful 🌸" },
  { src: photo4, caption: "My stylish queen 👑" },
  { src: photo5, caption: "That smile melts my heart 💖" },
  { src: photo6, caption: "Cutest ever 🥰" },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Heart className="w-8 h-8 text-primary mx-auto mb-4 fill-primary" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
            My Favorite Photos of You
          </h2>
          <p className="text-muted-foreground mt-4">
            Every picture captures a moment I treasure forever
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
              onClick={() => setSelectedPhoto(index)}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-card font-medium text-sm md:text-base">
                    {photo.caption}
                  </p>
                </div>
              </div>
              <Heart className="absolute top-3 right-3 w-6 h-6 text-primary fill-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedPhoto !== null && (
          <div
            className="fixed inset-0 bg-foreground/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="absolute top-4 right-4 text-card hover:text-primary transition-colors"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={photos[selectedPhoto].src}
              alt={photos[selectedPhoto].caption}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-card text-lg font-medium">
              {photos[selectedPhoto].caption}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PhotoGallery;
