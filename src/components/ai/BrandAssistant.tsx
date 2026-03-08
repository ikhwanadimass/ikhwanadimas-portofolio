
"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { generatePersonalBrandBio, GeneratePersonalBrandBioOutput } from '@/ai/flows/generate-personal-brand-bio';
import { useToast } from '@/hooks/use-toast';

export function BrandAssistant() {
  const [inputBio, setInputBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratePersonalBrandBioOutput | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!inputBio.trim()) return;
    setLoading(true);
    try {
      const output = await generatePersonalBrandBio({
        currentBio: inputBio,
        desiredTone: "santai tapi profesional",
        keywords: ["Creative", "Tech", "Solution Oriented"]
      });
      setResult(output);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Generate",
        description: "Maaf, terjadi kesalahan saat menghubungi asisten AI.",
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Tersalin!",
      description: "Konten telah disalin ke clipboard.",
    });
  };

  return (
    <section className="py-24 bg-gradient-to-b from-transparent to-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
              <Sparkles className="text-secondary" /> 
              AI Personal Branding Assistant
            </h2>
            <p className="text-muted-foreground">
              Tulis bio singkatmu, dan asisten AI kami akan menyulapnya menjadi headline & ringkasan yang memikat.
            </p>
          </div>

          <Card className="rounded-[2rem] glass shadow-xl border-none">
            <CardHeader>
              <CardTitle className="text-xl">Sempurnakan Brand Kamu</CardTitle>
              <CardDescription>Masukkan bio atau kata kunci tentang dirimu di bawah ini.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Textarea 
                placeholder="Contoh: Saya seorang web developer yang suka main gitar dan bikin website untuk UMKM..." 
                className="rounded-2xl min-h-[120px] bg-background/50 text-lg p-6"
                value={inputBio}
                onChange={(e) => setInputBio(e.target.value)}
              />
              <Button 
                onClick={handleGenerate} 
                disabled={loading || !inputBio.trim()}
                className="w-full h-14 rounded-xl text-lg font-bold"
              >
                {loading ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2 h-5 w-5" />}
                Generate Konten Kreatif
              </Button>

              {result && (
                <div className="space-y-6 pt-6 animate-in slide-in-from-bottom duration-500">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">Generated Headline:</h4>
                      <Button variant="ghost" size="sm" onClick={() => copyToClipboard(result.headline)}>
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <p className="text-2xl font-headline font-bold leading-tight border-l-4 border-primary pl-6 py-2">
                      {result.headline}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-primary">About Me Summary:</h4>
                      <Button variant="ghost" size="sm" onClick={() => copyToClipboard(result.aboutMeSummary)}>
                        {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                      </Button>
                    </div>
                    <p className="text-muted-foreground leading-relaxed italic bg-muted/50 p-6 rounded-2xl">
                      "{result.aboutMeSummary}"
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
