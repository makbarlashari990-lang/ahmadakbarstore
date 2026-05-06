"use client"

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { useShopStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ShieldCheck, Truck, CreditCard, Landmark, Wallet, Building2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function CheckoutPage() {
  const { cart, clearCart } = useShopStore();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 5000 ? 0 : 250;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate order processing
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      toast({
        title: "Order Placed Successfully!",
        description: "Thank you for shopping at Ahmad Akbar Premium Store.",
      });
      router.push('/');
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        <h2 className="text-2xl font-headline mb-4">No items to checkout</h2>
        <Button onClick={() => router.push('/')}>Return to Home</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-headline text-4xl font-bold mb-12">Secure Checkout</h1>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <form onSubmit={handlePlaceOrder} className="space-y-10">
              <section>
                <h3 className="font-headline text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">1</div>
                  Shipping Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" required className="bg-card h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" required className="bg-card h-12" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" required className="bg-card h-12" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="phone">Phone Number (Pakistan)</Label>
                    <Input id="phone" type="tel" placeholder="03XX XXXXXXX" required className="bg-card h-12" />
                  </div>
                  <div className="col-span-2 space-y-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input id="address" required className="bg-card h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" required className="bg-card h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">Postal Code</Label>
                    <Input id="zip" required className="bg-card h-12" />
                  </div>
                </div>
              </section>

              <section>
                <h3 className="font-headline text-2xl font-bold mb-6 flex items-center gap-3">
                   <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">2</div>
                   Payment Method
                </h3>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                  <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Truck className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-bold">Cash on Delivery</p>
                          <p className="text-xs text-muted-foreground">Pay when your order arrives</p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${paymentMethod === 'jazzcash' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                    <RadioGroupItem value="jazzcash" id="jazzcash" />
                    <Label htmlFor="jazzcash" className="flex-1 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Wallet className="h-5 w-5 text-[#E02F2E]" />
                        <div>
                          <p className="font-bold">JazzCash - 03078679868</p>
                          <p className="text-xs text-muted-foreground">Account: Muhammad Akbar</p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${paymentMethod === 'easypaisa' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                    <RadioGroupItem value="easypaisa" id="easypaisa" />
                    <Label htmlFor="easypaisa" className="flex-1 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Landmark className="h-5 w-5 text-[#2EBA2E]" />
                        <div>
                          <p className="font-bold">EasyPaisa - 03464876990</p>
                          <p className="text-xs text-muted-foreground">Account: Muhammad Akbar</p>
                        </div>
                      </div>
                    </Label>
                  </div>

                  <div className={`flex items-center space-x-4 p-4 rounded-xl border-2 transition-all cursor-pointer ${paymentMethod === 'raast' ? 'border-primary bg-primary/5' : 'border-border'}`}>
                    <RadioGroupItem value="raast" id="raast" />
                    <Label htmlFor="raast" className="flex-1 flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-bold">MCB Raast ID - 03078679868</p>
                          <p className="text-xs text-muted-foreground">Account: Muhammad Akbar</p>
                        </div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </section>

              <Button type="submit" disabled={isProcessing} className="w-full h-16 text-xl font-bold rounded-full shadow-lg shadow-primary/20">
                {isProcessing ? "Processing Order..." : `Confirm & Pay Rs. ${total.toLocaleString()}`}
              </Button>
            </form>

            <div className="space-y-8">
              <div className="bg-card rounded-2xl border-2 border-border p-8">
                <h3 className="font-headline text-2xl font-bold mb-6">Your Bag</h3>
                <div className="space-y-4 max-h-[400px] overflow-auto pr-2 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative h-16 w-16 rounded overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-sm">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3 pt-6 border-t border-border">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Delivery Fee</span>
                    <span>{shipping === 0 ? "FREE" : `Rs. ${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold pt-4">
                    <span>Total</span>
                    <span className="text-primary font-headline">Rs. {total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <ShieldCheck className="h-6 w-6 text-primary shrink-0" />
                  <div>
                    <p className="font-bold text-sm">Safe & Secure</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">Your transaction is protected with 256-bit SSL encryption. We never store your sensitive payment data.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-accent/5 border border-accent/10">
                  <Truck className="h-6 w-6 text-accent shrink-0" />
                  <div>
                    <p className="font-bold text-sm">Premium Delivery</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">Orders placed today are expected to arrive within 3-5 business days across Pakistan.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
