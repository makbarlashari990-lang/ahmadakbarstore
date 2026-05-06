"use client"

import { Navbar } from '@/components/layout/Navbar';
import { useShopStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useShopStore();
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 250;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <h1 className="font-headline text-4xl font-bold mb-8">Shopping Bag</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border">
            <ShoppingBag className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-headline mb-4">Your bag is empty</h2>
            <p className="text-muted-foreground mb-8">Looks like you haven't added anything to your cart yet.</p>
            <Link href="/">
              <Button size="lg" className="font-bold">Continue Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-6 p-6 bg-card rounded-xl border border-border group transition-all hover:shadow-lg">
                  <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-lg overflow-hidden shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-[10px] text-primary font-bold uppercase tracking-widest">{item.category}</p>
                        <h3 className="font-headline text-lg md:text-xl font-bold group-hover:text-primary transition-colors">{item.name}</h3>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-muted-foreground hover:text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border rounded-lg overflow-hidden h-10">
                        <button 
                          className="px-3 hover:bg-muted transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-4 font-bold min-w-[40px] text-center">{item.quantity}</span>
                        <button 
                          className="px-3 hover:bg-muted transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-bold text-lg">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="link" className="text-muted-foreground p-0" asChild>
                <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping</Link>
              </Button>
            </div>

            <div className="space-y-6">
              <div className="bg-card p-8 rounded-2xl border-2 border-primary/20 sticky top-24">
                <h3 className="font-headline text-2xl font-bold mb-6">Order Summary</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : `Rs. ${shipping}`}</span>
                  </div>
                  <div className="h-px bg-border my-4"></div>
                  <div className="flex justify-between text-xl font-bold text-foreground">
                    <span>Total</span>
                    <span className="text-primary font-headline">Rs. {(subtotal + shipping).toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link href="/checkout">
                    <Button className="w-full h-14 text-lg font-bold">Secure Checkout</Button>
                  </Link>
                  <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">
                    Available: COD • JazzCash • EasyPaisa
                  </p>
                </div>
                
                <div className="mt-8 p-4 bg-secondary/30 rounded-lg">
                  <p className="text-xs text-muted-foreground text-center">
                    Enjoy <span className="text-primary font-bold">FREE SHIPPING</span> on orders over Rs. 5,000. 
                    Your purchase is covered by our premium guarantee.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}