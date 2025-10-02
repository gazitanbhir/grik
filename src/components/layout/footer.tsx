import { Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/layout/logo';

export function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              Unlock Your Research Potential. Expert mentorship for your academic journey.
            </p>
          </div>
          <div className="grid gap-8 md:col-span-2 md:grid-cols-3">
            <div>
              <h3 className="font-headline font-semibold">Services</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-foreground">Topic Selection</Link></li>
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-foreground">Paper Writing</Link></li>
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-foreground">Project Guidance</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline font-semibold">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-headline font-semibold">Connect</h3>
              <div className="mt-4 flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-foreground" aria-label="Twitter">
                  <Twitter className="h-6 w-6" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-foreground" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} GRIK. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
