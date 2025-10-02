import Image from 'next/image';
import Link from 'next/link';
import { Lightbulb, FileText, Cog, Rocket, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { NotifyMeForm } from '@/components/notify-me-form';

const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-background');
const testimonials = [
  {
    quote:
      "GRIK's mentorship was a game-changer for my dissertation. I went from feeling lost to having a clear, actionable plan.",
    name: 'Dr. Evelyn Reed',
    title: 'PhD, Cognitive Science',
    avatar: PlaceHolderImages.find((p) => p.id === 'testimonial-avatar-1'),
  },
  {
    quote:
      'The paper writing support is incredible. My manuscript got accepted into a top-tier journal on the first submission!',
    name: 'Alex Chen',
    title: 'M.S. Candidate, Data Science',
    avatar: PlaceHolderImages.find((p) => p.id === 'testimonial-avatar-2'),
  },
  {
    quote:
      "I couldn't have finished my final year project without the project guidance. The code reviews were so insightful.",
    name: 'Samantha Jones',
    title: 'B.Eng, Mechanical Engineering',
    avatar: PlaceHolderImages.find((p) => p.id === 'testimonial-avatar-3'),
  },
];

const services = [
  {
    icon: Lightbulb,
    title: 'Topic Selection',
    description:
      'We help you discover and refine powerful research ideas aligned with your goals.',
  },
  {
    icon: FileText,
    title: 'Paper Writing',
    description:
      'Step-by-step writing support — from abstract to references with proper structure.',
  },
  {
    icon: Cog,
    title: 'Project Guidance',
    description:
      'Technical and documentation support to build academic or applied projects.',
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground px-4">
          <h1 className="font-headline text-4xl font-bold md:text-6xl">
            Unlock Your Research Potential.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Expert mentorship for your academic journey, from topic selection to
            final publication.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Link href="/services">Explore Our Services</Link>
          </Button>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              How We Can Help You Succeed
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              We provide tailored support at every stage of your research process.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <Card key={service.title} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardHeader className="items-center">
                  <div className="rounded-full bg-accent/10 p-4 text-accent">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline mt-4">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Launching Soon */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <Rocket className="h-16 w-16 text-accent mx-auto md:mx-0" />
            <h2 className="font-headline text-3xl font-bold md:text-4xl mt-4">
              Exciting Features Launching Soon!
            </h2>
            <p className="mt-4 max-w-lg text-primary-foreground/80">
              GRIK is evolving to bring you even more value. Stay tuned for:
            </p>
            <ul className="mt-6 space-y-3 text-left inline-block">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent" />
                <span>Interactive Courses</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent" />
                <span>Downloadable Resources</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-accent" />
                <span>Expert-Led Webinars</span>
              </li>
            </ul>
          </div>
          <div className="w-full">
            <Card className="bg-background/10 border-border/20">
              <CardHeader>
                <CardTitle className="font-headline text-primary-foreground">
                  Be the first to know
                </CardTitle>
              </CardHeader>
              <CardContent>
                <NotifyMeForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              Trusted by Researchers Like You
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Hear what our community has to say about their experience with GRIK.
            </p>
          </div>
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full mt-12"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="h-full flex flex-col">
                      <CardContent className="flex flex-col flex-grow items-start gap-4 p-6">
                        <p className="text-muted-foreground italic flex-grow">
                          "{testimonial.quote}"
                        </p>
                        <div className="flex items-center gap-4 pt-4 border-t w-full">
                          <Avatar>
                            {testimonial.avatar && (
                              <AvatarImage
                                src={testimonial.avatar.imageUrl}
                                alt={testimonial.name}
                              />
                            )}
                            <AvatarFallback>
                              {testimonial.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.title}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </section>
    </>
  );
}
