import Link from 'next/link';
import { BookMarked } from 'lucide-react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <BookMarked className="h-7 w-7 text-accent" />
      <span className="font-headline text-2xl font-bold text-foreground">GRIK</span>
    </div>
  );
}
