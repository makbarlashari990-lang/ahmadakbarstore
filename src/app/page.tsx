"use client"

import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/home/Hero';
import { FlashSale } from '@/components/home/FlashSale';
import { ProductCard } from '@/components/products/ProductCard';
import { Reviews } from '@/components/home/Reviews';
import { CustomStudio } from '@/components/custom/CustomStudio';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Utensils, Home, Layout, Cpu, MessageCircle, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product } from '@/lib/types';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const DUMMY_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Royal Gold Cutlery Set',
    price: 12500,
    originalPrice: 18000,
    category: 'Kitchen',
    rating: 4.8,
    reviewsCount: 156,
    image: PlaceHolderImages.find(img => img.id === 'prod-1')?.imageUrl || '',
    badge: 'BEST SELLER',
    description: 'A luxurious 24-piece gold-plated cutlery set, perfect for premium dining experiences.'
  },
  {
    id: '2',
    name: 'Smart Ambient LED Panel',
    price: 8900,
    originalPrice: 12000,
    category: 'Gadgets',
    rating: 4.5,
    reviewsCount: 89,
    image: PlaceHolderImages.find(img => img.id === 'prod-2')?.imageUrl || '',
    badge: 'NEW',
    description: 'Wi-Fi enabled smart LED panels that react to music and your environment.'
  },
  {
    id: '3',
    name: 'Crystal Vanity Organizer',
    price: 3400,
    category: 'Organizer',
    rating: 4.9,
    reviewsCount: 210,
    image: PlaceHolderImages.find(img => img.id === 'organizer-cat')?.imageUrl || '',
    description: 'Elegant crystal-clear rotating organizer for your premium skincare and perfumes.'
  },
  {
    id: '4',
    name: 'Nordic Ceramic Vase',
    price: 4500,
    originalPrice: 6000,
    category: 'Decor',
    rating: 4.7,
    reviewsCount: 45,
    image: PlaceHolderImages.find(img => img.id === 'decor-cat')?.imageUrl || '',
    description: 'Minimalist matte ceramic vase set, designed for modern home aesthetics.'
  },
  {
    id: '5',
    name: 'Bamboo Drawer Dividers',
    price: 2800,
    category: 'Organizer',
    rating: 4.6,
    reviewsCount: 120,
    image: PlaceHolderImages.find(img => img.id === 'prod-5')?.imageUrl || '',
    description: 'Natural bamboo dividers to bring order and luxury to your kitchen drawers.'
  },
  {
    id: '6',
    name: 'Golden Kitchen Scale',
    price: 5500,
    originalPrice: 7500,
    category: 'Kitchen',
    rating: 4.4,
    reviewsCount: 34,
    image: PlaceHolderImages.find(img => img.id === 'prod-6')?.imageUrl || '',
    badge: 'HOT',
    description: 'Highly accurate digital scale with a brushed gold finish for gourmet cooking.'
  },
  {
    id: '7',
    name: 'Self-Watering Luxe Planter',
    price: 3900,
    category: 'Decor',
    rating: 4.8,
    reviewsCount: 78,
    image: PlaceHolderImages.find(img => img.id === 'prod-7')?.imageUrl || '',
    description: 'Smart self-watering system wrapped in a premium stone-finish pot.'
  },
  {
    id: '8',
    name: 'UV Sterilizer Box',
    price: 6500,
    originalPrice: 9000,
    category: 'Gadgets',
    rating: 4.3,
    reviewsCount: 56,
    image: PlaceHolderImages.find(img => img.id === 'prod-8')?.imageUrl || '',
    description: 'Fast UV-C sanitizing box for phones, keys, and accessories.'
  }
];

const CATEGORIES = [
  { 
    name: 'Kitchen', 
    icon: Utensils, 
    imageUrl: PlaceHolderImages.find(img => img.id === 'kitchen-cat')?.imageUrl || '',
    hint: PlaceHolderImages.find(img => img.id === 'kitchen-cat')?.imageHint || ''
  },
  { 
    name: 'Decor', 
    icon: Home, 
    imageUrl: PlaceHolderImages.find(img => img.id === 'decor-cat')?.imageUrl || '',
    hint: PlaceHolderImages.find(img => img.id === 'decor-cat')?.imageHint || ''
  },
  { 
    name: 'Organizer', 
    icon: Layout, 
    imageUrl: PlaceHolderImages.find(img => img.id === 'organizer-cat')?.imageUrl || '',
    hint: PlaceHolderImages.find(img => img.id === 'organizer-cat')?.imageHint || ''
  },
  { 
    name: 'Gadgets', 
    icon: Cpu, 
    imageUrl: PlaceHolderImages.find(img => img.id === 'gadget-cat')?.imageUrl || '',
    hint: PlaceHolderImages.find(img => img.id === 'gadget-cat')?.imageHint || ''
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <FlashSale />

        {/* Categories Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="font-headline text-4xl font-bold">Shop By Category</h2>
                <p className="text-muted-foreground mt-2">Find exactly what your home needs</p>
              </div>
              <Button variant="link" className="text-primary font-bold">View All Categories <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {CATEGORIES.map((cat, i) => (
                <Link key={i} href={`/category/${cat.name.toLowerCase()}`} className="group relative h-72 rounded-xl overflow-hidden shadow-xl">
                  <Image 
                    src={cat.imageUrl} 
                    alt={cat.name} 
                    fill 
                    className="object-cover transition-transform group-hover:scale-110 brightness-75 group-hover:brightness-50" 
                    data-ai-hint={cat.hint}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                    <cat.icon className="h-10 w-10 text-primary mb-3 transition-transform group-hover:scale-125" />
                    <h3 className="font-headline text-2xl font-bold text-white tracking-wide">{cat.name}</h3>
                    <p className="text-white/60 text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Explore Collection</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Best Sellers Section */}
        <section className="py-20 bg-secondary/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge className="bg-primary/20 text-primary border-primary mb-4 px-4 py-1">MOST WANTED</Badge>
              <h2 className="font-headline text-5xl font-bold">Our Best Sellers</h2>
              <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-8">
              {DUMMY_PRODUCTS.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button size="lg" className="px-12 h-14 font-bold rounded-full">Explore All Products</Button>
            </div>
          </div>
        </section>

        {/* Custom Studio Preview */}
        <CustomStudio />

        {/* Reviews Section */}
        <Reviews />

        {/* Trust Indicators */}
        <section className="py-16 border-y bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: ShieldCheck, title: "100% Original", desc: "Authentic premium products only" },
                { icon: Truck, title: "Express Shipping", desc: "Fast delivery across Pakistan" },
                { icon: RefreshCw, title: "Easy Returns", desc: "15-day no questions asked return" },
                { icon: MessageCircle, title: "24/7 Support", desc: "Dedicated team at your service" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 rounded-xl hover:bg-secondary/50 transition-colors">
                  <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="font-headline text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card text-card-foreground pt-20 pb-10 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link href="/" className="font-headline text-3xl font-bold italic text-primary">
                AHMAD AKBAR
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Your destination for premium home essentials, innovative gadgets, and high-end personalized designs. Experience luxury living in Pakistan.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">F</div>
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">I</div>
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">W</div>
              </div>
            </div>

            <div>
              <h4 className="font-headline text-xl font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="/shop" className="hover:text-primary transition-colors">All Products</Link></li>
                <li><Link href="/custom" className="hover:text-primary transition-colors">Custom Designs</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Support</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-headline text-xl font-bold mb-6">Customer Care</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><Link href="/shipping" className="hover:text-primary transition-colors">Shipping Policy</Link></li>
                <li><Link href="/returns" className="hover:text-primary transition-colors">Returns & Refunds</Link></li>
                <li><Link href="/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
                <li><Link href="/track" className="hover:text-primary transition-colors">Track Your Order</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-headline text-xl font-bold mb-6">Contact Us</h4>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>Gulberg III, Lahore, Pakistan</p>
                <p>Phone: 03078679868</p>
                <p>Email: premium@ahmadakbar.pk</p>
                <div className="pt-4">
                  <Button variant="outline" className="w-full gap-2 border-primary text-primary hover:bg-primary hover:text-white" asChild>
                    <Link href="https://wa.me/923078679868" target="_blank">
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <p>© 2024 Ahmad Akbar Premium Store. All Rights Reserved.</p>
            <div className="flex items-center gap-6 uppercase font-bold tracking-widest">
              <span>EasyPaisa</span>
              <span>JazzCash</span>
              <span>COD</span>
            </div>
          </div>
        </div>
      </footer>

      <Link 
        href="https://wa.me/923078679868" 
        target="_blank" 
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center gap-2 group"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold">WhatsApp Us</span>
      </Link>
    </div>
  );
}
