import { GalleryGrid } from '@/components/gallery/gallery-grid';
import { GalleryUploader } from '@/components/gallery/uploader';

export default function GalleryPage() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="container py-16 md:py-24">
        <div className="mb-12 text-center">
          <h1 className="font-headline text-5xl font-bold text-primary">
            Our Sweet Creations
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-xl text-muted-foreground">
            Explore our full range of traditional Algerian pastries, each handcrafted with care and the finest ingredients.
          </p>
        </div>

        <GalleryGrid />

        <div className="mt-24 rounded-lg border bg-card p-8 shadow-sm">
           <h2 className="font-headline text-3xl font-bold">Upload Your Dessert Photo</h2>
            <p className="mt-2 text-muted-foreground">
              Have a photo of a new dessert? Use our AI tool to check if it meets our quality standards for the website.
            </p>
            <div className="mt-6">
              <GalleryUploader />
            </div>
        </div>
      </div>
    </div>
  );
}
