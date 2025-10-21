import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { desserts } from '@/data/desserts';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function GalleryGrid() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {desserts.map((dessert) => {
        const image = PlaceHolderImages.find((img) => img.id === dessert.imageId);
        return (
          <Card key={dessert.id} className="group overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-xl">
            <CardContent className="p-0">
              {image && (
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={image.imageUrl}
                    alt={dessert.name}
                    width={600}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="font-headline text-xl font-bold">{dessert.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{dessert.description}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
