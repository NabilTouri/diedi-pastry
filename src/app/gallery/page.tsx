import { GalleryGrid } from '@/components/gallery/gallery-grid';

export default function GalleryPage() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="container py-20 md:py-24">
        <div className="mb-16 text-center">
          <h1 className="font-headline text-5xl font-bold text-primary">
            Our Sweet Creations
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            Explore our full range of traditional Algerian pastries, each handcrafted with care and the finest ingredients.
          </p>
        </div>

        <GalleryGrid />
      </div>
    </div>
  );
}
