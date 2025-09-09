import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { UploadCloud, Film, Type, SmilePlus, Scissors, Layers, Sparkles, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: <ImageIcon className="w-8 h-8 text-primary" />,
    title: 'Image Upscaling',
    description: 'Increase image resolution by 40% with our advanced AI algorithms, bringing clarity to every detail.',
  },
  {
    icon: <Film className="w-8 h-8 text-primary" />,
    title: 'Video Upscaling',
    description: 'Enhance your videos to 4K resolution, improving quality while preserving the original style.',
  },
  {
    icon: <Type className="w-8 h-8 text-primary" />,
    title: 'Text Overlay',
    description: 'Add beautiful and customizable text to your media with a wide variety of fonts and styles.',
  },
  {
    icon: <SmilePlus className="w-8 h-8 text-primary" />,
    title: 'Sticker Integration',
    description: 'Get creative by adding fun stickers and graphical elements to your images and videos.',
  },
  {
    icon: <Scissors className="w-8 h-8 text-primary" />,
    title: 'Basic Video Editing',
    description: 'Quickly crop, trim, and merge video clips with our simple and intuitive editing tools.',
  },
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: 'Ratio Options',
    description: 'Optimize your content for any platform with easy-to-use aspect ratio presets for social media.',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="py-20 md:py-32 text-center">
          <div className="container mx-auto px-4">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-foreground">
              Upscale & Enhance Your Media Instantly
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Transform your images and videos with AI-powered tools. From 4K upscaling to creative edits, Rescale Studio brings your vision to life.
            </p>
            <Link href="/edit">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-lg px-8 py-6 rounded-full shadow-lg transition-transform transform hover:scale-105">
                <UploadCloud className="mr-2 h-6 w-6" />
                Start Editing for Free
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground mt-4">No account required. Just upload and create.</p>
          </div>
        </section>

        <section className="relative py-16 md:py-24 bg-secondary/30">
            <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px)', backgroundSize: '1.5rem 1.5rem'}}></div>
            <div className="container mx-auto px-4 relative">
                <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                    <div className="md:w-1/2">
                        <Image src="https://picsum.photos/800/600" alt="Enhanced media example" width={800} height={600} className="rounded-2xl shadow-2xl" data-ai-hint="creative abstract" />
                    </div>
                    <div className="md:w-1/2">
                         <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">Powerful Editing, Made Simple</h2>
                        <p className="text-muted-foreground text-lg mb-6">Our intuitive editor gives you access to a full suite of enhancement tools. Add sounds, create slideshows, apply filters, and convert your media to any format you need. It’s professional-grade editing that anyone can master.</p>
                        <Link href="/edit">
                            <Button variant="outline" size="lg">Explore the Editor</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Everything You Need to Create</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mt-2">A complete toolkit for modern creators and storytellers.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="bg-card border-none shadow-lg hover:shadow-xl transition-shadow rounded-2xl text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                            {feature.icon}
                        </div>
                        <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
