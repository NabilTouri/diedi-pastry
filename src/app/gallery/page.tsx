import { GalleryGrid } from '@/components/gallery/gallery-grid';

export default function GalleryPage() {
  return (
    <div className="animate-fade-in">
      <div className="container py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="mb-10 md:mb-14 text-center">
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-primary">
            Our Sweet Creations
          </h1>
          <p className="mx-auto mt-3 md:mt-4 max-w-3xl text-base md:text-lg lg:text-xl text-muted-foreground px-4">
            Explore our full range of traditional Algerian pastries, each handcrafted with care and the finest ingredients.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  );
}
