"use client"

import Link from 'next/link';
import { ShoppingBag, User, Search, Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useShopStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Navbar() {
  const cart = useShopStore((state) => state.cart);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-background">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="text-lg font-headline hover:text-primary">Home</Link>
                <Link href="/shop" className="text-lg font-headline hover:text-primary">All Products</Link>
                <Link href="/custom" className="text-lg font-headline hover:text-primary">Custom Studio</Link>
                <Link href="/admin" className="text-lg font-headline hover:text-primary">Admin Panel</Link>
              </nav>
            </SheetContent>
          </Sheet>
          
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-headline text-xl md:text-2xl font-bold tracking-tighter text-primary italic">
              AHMAD AKBAR
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <Link href="/shop" className="transition-colors hover:text-primary">Shop</Link>
            <Link href="/custom" className="transition-colors hover:text-primary">Custom Design</Link>
            <Link href="/admin" className="transition-colors hover:text-primary">Admin</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 mr-4 text-xs font-medium text-muted-foreground border-r pr-4">
             <Phone className="h-3 w-3 text-primary" />
             <span>03078679868</span>
          </div>
          
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
            <Search className="h-5 w-5" />
          </Button>
          
          <Link href="/admin">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          
          <Link href="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-primary text-primary-foreground">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
