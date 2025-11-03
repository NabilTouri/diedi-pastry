
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { desserts } from '@/data/desserts';
import { testimonials } from '@/data/testimonials';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');
const aboutChefImage = PlaceHolderImages.find((img) => img.id === 'about-chef');
const galleryPreviewDesserts = desserts.slice(0, 4);


export default function Home() {
  return (
    <div className="flex animate-in flex-col fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full sm:h-[70vh] md:h-[85vh]">
        {heroImage && (
           <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold !leading-tight drop-shadow-md max-w-5xl">
            A Taste of Tradition
          </h1>
          <p className="mt-4 md:mt-6 max-w-2xl text-base sm:text-lg md:text-xl drop-shadow-sm px-4">
            Discover the rich heritage of Algerian sweets, handcrafted with passion.
          </p>
          <Button asChild className="mt-6 md:mt-8" size="lg">
            <Link href="/gallery">
              Explore Our Desserts <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="grid items-center gap-8 md:gap-12 lg:gap-16 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
              From Algeria, With Love
            </h2>
            <p className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
              Our founder, a mother with a deep-rooted passion for her heritage, brings the authentic flavors of traditional Algerian desserts to your table. Each pastry is a story, a memory, and a piece of home, made from cherished family recipes passed down through generations.
            </p>
            <Button asChild variant="link" className="mt-4 md:mt-6 px-0 text-base md:text-lg">
              <Link href="/about">
                Read Her Story <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
          <div className="order-1 md:order-2">
            {aboutChefImage && (
              <Image
                src={aboutChefImage.imageUrl}
                alt={aboutChefImage.description}
                width={600}
                height={800}
                className="mx-auto aspect-[3/4] rounded-lg object-cover shadow-lg w-full max-w-md md:max-w-none"
                data-ai-hint={aboutChefImage.imageHint}
              />
            )}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="bg-secondary py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="container">
          <div className="mb-10 md:mb-14 text-center">
            <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold">Our Specialties</h2>
            <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-base md:text-lg text-muted-foreground px-4">
              A glimpse into our collection of handcrafted Algerian delights.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {galleryPreviewDesserts.map((dessert) => {
              const image = PlaceHolderImages.find(
                (img) => img.id === dessert.imageId
              );
              return (
                <Card key={dessert.id} className="overflow-hidden shadow-md transition-shadow duration-300 hover:shadow-xl">
                  <CardContent className="p-0">
                    {image && (
                      <div className="overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={dessert.name}
                          width={600}
                          height={400}
                          className="aspect-video w-full object-cover transition-transform duration-300 hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                    <div className="p-4 md:p-6">
                      <h3 className="text-lg md:text-xl font-bold">{dessert.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{dessert.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-10 md:mt-14 text-center">
            <Button asChild size="lg">
              <Link href="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="mb-10 md:mb-14 text-center">
          <h2 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold">What Our Customers Say</h2>
          <p className="mx-auto mt-3 md:mt-4 max-w-2xl text-base md:text-lg text-muted-foreground px-4">
            We are proud to share the sweet words from our community.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="flex flex-col bg-card">
              <CardContent className="flex flex-grow flex-col p-6 md:p-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 md:h-5 md:w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-4 md:mt-6 flex-grow text-base md:text-lg italic text-foreground/80 leading-relaxed">"{testimonial.quote}"</p>
                <p className="mt-4 md:mt-6 font-bold text-primary text-sm md:text-base">- {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
