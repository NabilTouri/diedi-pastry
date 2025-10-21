'use client';

import Image from 'next/image';
import Link from 'next/link';
import Autoplay from 'embla-carousel-autoplay';
import { ArrowRight, Star } from 'lucide-react';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { desserts } from '@/data/desserts';
import { testimonials } from '@/data/testimonials';

const heroImageIds = ['hero-1', 'hero-2', 'hero-3'];
const heroImages = PlaceHolderImages.filter((img) => heroImageIds.includes(img.id));

const galleryPreviewDesserts = desserts.slice(0, 4);
const aboutChefImage = PlaceHolderImages.find((img) => img.id === 'about-chef');

export default function Home() {
  return (
    <div className="flex flex-col animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full md:h-[85vh]">
        <Carousel
          className="h-full w-full"
          plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          opts={{ loop: true }}
        >
          <CarouselContent>
            {heroImages.map((image) => (
              <CarouselItem key={image.id}>
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover"
                  priority={heroImages.indexOf(image) === 0}
                  data-ai-hint={image.imageHint}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </Carousel>
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-black/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="font-headline text-5xl font-bold !leading-tight drop-shadow-md md:text-7xl">
            A Taste of Tradition
          </h1>
          <p className="mt-4 max-w-2xl text-lg drop-shadow-sm md:text-xl">
            Discover the rich heritage of Algerian sweets, handcrafted with passion.
          </p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/gallery">
              Explore Our Desserts <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <section className="container py-20 md:py-32">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-4xl font-bold text-primary">
              From Algeria, With Love
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Our founder, a mother with a deep-rooted passion for her heritage, brings the authentic flavors of traditional Algerian desserts to your table. Each pastry is a story, a memory, and a piece of home, made from cherished family recipes passed down through generations.
            </p>
            <Button asChild variant="link" className="mt-4 px-0 text-lg">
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
                className="mx-auto aspect-[3/4] rounded-lg object-cover shadow-lg"
                data-ai-hint={aboutChefImage.imageHint}
              />
            )}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section */}
      <section className="bg-secondary py-20 md:py-32">
        <div className="container">
          <div className="mb-16 text-center">
            <h2 className="font-headline text-4xl font-bold">Our Specialties</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              A glimpse into our collection of handcrafted Algerian delights.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
                    <div className="p-6">
                      <h3 className="font-headline text-xl font-bold">{dessert.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{dessert.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="mt-16 text-center">
            <Button asChild size="lg">
              <Link href="/gallery">View Full Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="container py-20 md:py-32">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold">What Our Customers Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We are proud to share the sweet words from our community.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-lg italic text-foreground">"{testimonial.quote}"</p>
                <p className="mt-6 font-bold text-primary">- {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
