"use client"

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const REVIEWS = [
  {
    name: "Arslan Khan",
    rating: 5,
    text: "Excellent quality product! The kitchen set I ordered is even better than what was shown in the pictures. Highly recommended store in Pakistan.",
    image: "https://picsum.photos/seed/p1/200/200"
  },
  {
    name: "Sara Ahmed",
    rating: 5,
    text: "The custom mug design was perfect. It makes for such a thoughtful gift. The preview tool was very accurate to the final product.",
    image: "https://picsum.photos/seed/p2/200/200"
  },
  {
    name: "Zain Ali",
    rating: 4,
    text: "Quick delivery and original products. Ahmad Akbar Premium Store is now my go-to for home gadgets.",
    image: "https://picsum.photos/seed/p3/200/200"
  },
  {
    name: "Fatima Malik",
    rating: 5,
    text: "Loved the velvet cushions! The color is so rich and fits my premium interior perfectly.",
    image: "https://picsum.photos/seed/p4/200/200"
  }
];

export function Reviews() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold mb-4">What Our Clients Say</h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {REVIEWS.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="h-full border-none bg-card shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Quote className="h-20 w-20 text-primary" />
                  </div>
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-primary text-primary' : 'text-muted'}`} />
                      ))}
                    </div>
                    <p className="text-muted-foreground italic mb-6 leading-relaxed">"{review.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary">
                        <Image src={review.image} alt={review.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-foreground">{review.name}</p>
                        <p className="text-xs text-primary font-bold">Verified Buyer</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8 gap-4">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}