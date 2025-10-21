import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const aboutChefImage = PlaceHolderImages.find((img) => img.id === 'about-chef');

export default function AboutPage() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="container py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-center font-headline text-5xl font-bold text-primary">
            Our Culinary Heart
          </h1>
          <p className="mt-4 text-center text-xl text-muted-foreground">
            The story behind every sweet creation.
          </p>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 md:grid-cols-3">
            <div className="md:col-span-1">
              {aboutChefImage && (
                <Image
                  src={aboutChefImage.imageUrl}
                  alt={aboutChefImage.description}
                  width={600}
                  height={800}
                  className="aspect-[3/4] rounded-lg object-cover shadow-lg"
                  data-ai-hint={aboutChefImage.imageHint}
                />
              )}
            </div>
            <div className="space-y-6 text-lg text-foreground/80 md:col-span-2">
              <p>
                In a small kitchen filled with the scents of orange blossom, honey, and toasted almonds, a mother's love for her heritage found its sweetest expression. The founder of "Taste of Algeria" is not just a pastry chef; she is a guardian of tradition, a storyteller through flavor, and a mother who has poured her heart into preserving the culinary treasures of her homeland.
              </p>
              <p>
                Growing up in Algeria, she was surrounded by the vibrant culture of communal baking, where recipes were not written down but passed from hand to hand, heart to heart. Every festival, every family gathering was marked by an array of handcrafted sweets, each with its own history and significance. These are the memories that fuel her passion.
              </p>
              <p>
                After moving abroad, she found herself yearning for those familiar tastes. The commercial pastries she found lacked the soul and authenticity she remembered. It was this longing that inspired her to recreate the desserts of her childhood, first for her family, and now, for you.
              </p>
              <p>
                Using only the finest ingredients and time-honored techniques, she meticulously crafts each piece, ensuring that every bite is an authentic journey to the heart of Algeria. This is more than a business; it's a mission to share the warmth, generosity, and rich history of Algerian culture, one delectable pastry at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
