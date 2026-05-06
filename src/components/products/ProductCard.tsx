"use client"

import Image from 'next/image';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/lib/types';
import { useShopStore } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { QuickView } from './QuickView';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useShopStore();
  const { toast } = useToast();
  const [showQuickView, setShowQuickView] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your shopping bag.`,
    });
  };

  return (
    <>
      <div className="group relative bg-card rounded-lg overflow-hidden border transition-all hover:shadow-xl hover:shadow-primary/5">
        <div 
          className="aspect-square relative overflow-hidden cursor-pointer"
          onClick={() => setShowQuickView(true)}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {product.badge && (
            <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground border-none font-bold text-[10px]">
              {product.badge}
            </Badge>
          )}

          {/* Quick Actions Overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button size="icon" variant="secondary" className="rounded-full" onClick={() => setShowQuickView(true)}>
              <Eye className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="primary" className="rounded-full" onClick={handleAddToCart}>
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-3">
          <p className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">{product.category}</p>
          <h3 
            className="font-headline text-sm font-semibold truncate cursor-pointer hover:text-primary"
            onClick={() => setShowQuickView(true)}
          >
            {product.name}
          </h3>
          
          <div className="flex items-center gap-1 my-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'}`}
                />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground">({product.reviewsCount})</span>
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-primary font-bold text-base">Rs. {product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-muted-foreground text-xs line-through">Rs. {product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full mt-3 h-8 text-[11px] opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={handleAddToCart}
          >
            Quick Add
          </Button>
        </div>
      </div>
      <QuickView product={product} open={showQuickView} onOpenChange={setShowQuickView} />
    </>
  );
}