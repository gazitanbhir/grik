import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Target, Eye } from 'lucide-react';

const heroImage = PlaceHolderImages.find((p) => p.id === 'about-us-hero');
const teamMembers = [
  {
    name: 'Dr. Alistair Finch',
    role: 'Founder & Lead Mentor',
    avatar: PlaceHolderImages.find((p) => p.id === 'team-member-1'),
  },
  {
    name: 'Dr. Beatrice Chen',
    role: 'Head of Writing Services',
    avatar: PlaceHolderImages.find((p) => p.id === 'team-member-2'),
  },
  {
    name: 'Carlos Diaz',
    role: 'Lead Project Advisor',
    avatar: PlaceHolderImages.find((p) => p.id === 'team-member-3'),
  },
  {
    name: 'Diana Prince',
    role: 'Community Manager',
    avatar: PlaceHolderImages.find((p) => p.id === 'team-member-4'),
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative h-[50vh] min-h-[300px] w-full">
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
          <h1 className="font-headline text-4xl font-bold md:text-5xl">
            About GRIK
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            We are a collective of passionate researchers and educators dedicated
            to empowering the next generation of innovators.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="inline-flex rounded-full bg-accent/10 p-4 text-accent">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="font-headline text-2xl font-bold">Our Mission</h2>
              <p className="text-muted-foreground">
                To make high-quality research mentorship accessible to every
                student and early-career researcher, regardless of their
                background or institution.
              </p>
            </div>
            <div className="space-y-2">
              <div className="inline-flex rounded-full bg-accent/10 p-4 text-accent">
                <Eye className="h-8 w-8" />
              </div>
              <h2 className="font-headline text-2xl font-bold">Our Vision</h2>
              <p className="text-muted-foreground">
                A world where every brilliant idea has the guidance and support it
                needs to become a reality and make a tangible impact.
              </p>
            </div>
            <div className="space-y-2">
              <div className="inline-flex rounded-full bg-accent/10 p-4 text-accent">
                <Users className="h-8 w-8" />
              </div>
              <h2 className="font-headline text-2xl font-bold">Our Team</h2>
              <p className="text-muted-foreground">
                Our mentors are experienced academics and industry professionals
                from world-class institutions, committed to your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold md:text-4xl">
              Meet the Team
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              The driving force behind our mission.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <Card key={member.name} className="text-center shadow-md">
                <CardContent className="p-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-2 border-accent">
                    {member.avatar && (
                      <AvatarImage src={member.avatar.imageUrl} alt={member.name} />
                    )}
                    <AvatarFallback>
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-headline font-semibold text-lg">
                    {member.name}
                  </h3>
                  <p className="text-accent font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
