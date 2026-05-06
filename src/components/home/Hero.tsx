import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');
  
  return (
    <section className="relative h-[80vh] w-full overflow-hidden">
      <Image
        src={heroImg?.imageUrl || ''}
        alt="Premium Home Essentials"
        fill
        className="object-cover brightness-50"
        priority
      />
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl space-y-6">
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-white leading-tight">
              Premium <span className="text-primary italic">Home Essentials</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-lg font-body">
              Elevate your living space with our curated collection of luxury decor, gadgets, and personalized designs.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/shop">
                <Button size="lg" className="h-14 px-8 text-lg font-bold">Shop Collection</Button>
              </Link>
              <Link href="/custom">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold text-white border-white hover:bg-white hover:text-black">
                  Design Your Own
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Trust Badge */}
      <div className="absolute bottom-8 right-8 hidden md:block">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-lg flex items-center gap-4">
           <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
             <span className="text-primary-foreground font-bold">100%</span>
           </div>
           <div>
             <p className="text-white font-bold text-sm">Original Products</p>
             <p className="text-gray-300 text-xs">Ahmad Akbar Quality Guarantee</p>
           </div>
        </div>
      </div>
    </section>
  );
}