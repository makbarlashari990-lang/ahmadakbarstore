"use client"

import { useState } from 'react';
import { Upload, Wand2, Info, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { customProductDesignPreview } from '@/ai/flows/custom-product-design-preview';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

export function CustomStudio() {
  const [productType, setProductType] = useState('mug');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setPreviewImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generatePreview = async () => {
    if (!selectedImage) {
      toast({
        title: "No design uploaded",
        description: "Please upload your design image first.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await customProductDesignPreview({
        designImage: selectedImage,
        productType
      });
      setPreviewImage(result.previewImage);
      toast({
        title: "Preview Generated",
        description: "Your custom design visualization is ready!"
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Generation failed",
        description: "Unable to generate preview. Please try a smaller image.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-20 bg-background" id="custom-studio">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-headline text-5xl font-bold mb-4">Personal Design Studio</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Upload your unique artwork or logo and see it live on our premium products using AI-powered visualization.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Card className="border-border bg-card shadow-2xl overflow-hidden">
            <CardContent className="p-8">
              <h3 className="font-headline text-2xl mb-6">1. Customize Product</h3>
              
              <div className="space-y-8">
                <div>
                  <label className="text-sm font-bold uppercase text-primary mb-3 block">Choose Product Type</label>
                  <Tabs value={productType} onValueChange={setProductType} className="w-full">
                    <TabsList className="grid grid-cols-3 w-full bg-secondary">
                      <TabsTrigger value="mug" className="font-bold">Premium Mug</TabsTrigger>
                      <TabsTrigger value="t-shirt" className="font-bold">Luxury Tee</TabsTrigger>
                      <TabsTrigger value="phone-case" className="font-bold">Case</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div>
                  <label className="text-sm font-bold uppercase text-primary mb-3 block">Upload Your Design</label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center bg-background/50 transition-colors hover:bg-background/80">
                    {selectedImage ? (
                      <div className="relative h-48 w-full">
                        <Image src={selectedImage} alt="Uploaded" fill className="object-contain" />
                        <Button 
                          variant="destructive" 
                          size="sm" 
                          className="absolute top-0 right-0 h-6 w-6 rounded-full p-0"
                          onClick={() => setSelectedImage(null)}
                        >
                          &times;
                        </Button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <Upload className="h-12 w-12 text-muted-foreground mb-4" />
                        <p className="text-sm text-muted-foreground mb-4">Drop your JPG or PNG here (Max 5MB)</p>
                        <input
                          type="file"
                          id="file-upload"
                          className="hidden"
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                        <Button asChild variant="secondary">
                          <label htmlFor="file-upload" className="cursor-pointer">Select Image</label>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                <Button 
                  className="w-full h-14 text-lg font-bold gap-3" 
                  disabled={!selectedImage || isGenerating}
                  onClick={generatePreview}
                >
                  {isGenerating ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <Wand2 className="h-6 w-6" />
                  )}
                  {isGenerating ? "Generating Magic..." : "Generate Live Preview"}
                </Button>

                <div className="flex items-start gap-3 p-4 bg-primary/10 rounded-lg text-xs text-primary/80">
                  <Info className="h-4 w-4 shrink-0" />
                  <p>Our AI will realistically place your design on the {productType}, accounting for shadows, curves, and textures.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col h-full">
            <h3 className="font-headline text-2xl mb-6">2. Live Preview Visualization</h3>
            <div className="flex-1 min-h-[500px] relative rounded-2xl border-2 border-border bg-card overflow-hidden flex items-center justify-center bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent">
              {previewImage ? (
                <Image src={previewImage} alt="Live Preview" fill className="object-contain p-8" />
              ) : (
                <div className="text-center p-8 max-w-sm">
                  <div className="h-64 w-64 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center animate-pulse">
                     <Wand2 className="h-20 w-20 text-muted-foreground/30" />
                  </div>
                  <p className="text-muted-foreground font-medium">Your customized product preview will appear here once you upload a design and click generate.</p>
                </div>
              )}
            </div>
            
            {previewImage && (
              <div className="mt-8 flex gap-4">
                <Button variant="outline" className="flex-1 h-12">Edit Design</Button>
                <Button className="flex-1 h-12 font-bold">Add Custom Product to Cart</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}