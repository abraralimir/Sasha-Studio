import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Scale } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="p-2 bg-primary text-primary-foreground rounded-lg">
            <Scale className="h-6 w-6" />
          </div>
          <span className="font-headline text-xl font-bold tracking-tight">
            Rescale Studio
          </span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/edit">
            <Button variant="ghost">Editor</Button>
          </Link>
          <Link href="/edit">
            <Button className="bg-primary hover:bg-primary/90 hidden sm:inline-flex">Start Editing</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
