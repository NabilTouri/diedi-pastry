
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
    <div className="flex animate-in flex-col gap-16 fade-in duration-500 md:gap-24">
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full md:h-[90vh]">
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
      <section className="container py-16 md:py-24">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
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
      <section className="bg-secondary py-20 md:py-28">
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
                      <h3 className="text-xl font-bold">{dessert.name}</h3>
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
      <section className="container py-20 md:py-28">
        <div className="mb-16 text-center">
          <h2 className="font-headline text-4xl font-bold">What Our Customers Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We are proud to share the sweet words from our community.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="flex flex-col bg-card">
              <CardContent className="flex flex-grow flex-col p-8">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mt-6 flex-grow text-lg italic text-foreground/80">"{testimonial.quote}"</p>
                <p className="mt-6 font-bold text-primary">- {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
