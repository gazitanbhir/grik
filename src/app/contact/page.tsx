import { Mail, Phone, MapPin } from 'lucide-react';
import { ContactForm } from './contact-form';

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container py-16 md:py-24">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold md:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Have a question or want to work with us? Drop us a line!
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="bg-accent/10 text-accent p-3 rounded-full">
                  <Mail className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">Email</h3>
                <p className="text-muted-foreground">
                  Our support team is here to help.
                </p>
                <a
                  href="mailto:support@grik.com"
                  className="text-accent font-medium hover:underline"
                >
                  support@grik.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="bg-accent/10 text-accent p-3 rounded-full">
                  <Phone className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">Phone</h3>
                <p className="text-muted-foreground">Mon-Fri from 9am to 5pm.</p>
                <a
                  href="tel:+1234567890"
                  className="text-accent font-medium hover:underline"
                >
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="bg-accent/10 text-accent p-3 rounded-full">
                  <MapPin className="h-6 w-6" />
                </div>
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">Office</h3>
                <p className="text-muted-foreground">
                  123 Research Parkway, Innovation City, USA
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border bg-card p-8 shadow-sm">
            <h2 className="font-headline text-2xl font-bold mb-6">
              Send us a message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
