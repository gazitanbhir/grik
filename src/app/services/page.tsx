import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { TopicSuggestionTool } from './topic-suggestion-tool';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    value: 'topic-selection',
    label: 'Topic Selection',
    title: 'Discover Your Breakthrough Idea',
    description:
      'Struggling to find a research topic that is novel, interesting, and feasible? Our mentors work with you to brainstorm, validate ideas against existing literature, and formulate a strong, compelling research question that sets the foundation for a successful paper.',
    includes: [
      'Personalized Brainstorming Sessions',
      'Literature Gap Analysis',
      'Feasibility Assessment',
      'Research Question Formulation',
    ],
    cta: 'Find Your Topic',
    component: <TopicSuggestionTool />,
  },
  {
    value: 'paper-writing',
    label: 'Paper Writing',
    title: 'Craft a Publication-Ready Paper',
    description:
      'Transform your research into a polished, well-structured manuscript. We provide step-by-step support, ensuring your paper meets the highest standards of academic writing, from a clear abstract to a meticulously formatted bibliography.',
    includes: [
      'Abstract & Introduction Crafting',
      'Methodology Structuring',
      'Data Presentation & Analysis',
      'Reference Management (APA, MLA, etc.)',
      'Proofreading & Formatting',
    ],
    cta: 'Start Writing Your Paper',
  },
  {
    value: 'project-guidance',
    label: 'Project Guidance',
    title: 'Build Your Academic or Applied Project',
    description:
      'Get expert technical and documentation support for your academic or applied projects. Whether you need help with scoping, code implementation, or preparing your final report and presentation, our mentors are here to guide you.',
    includes: [
      'Technical Scoping & Planning',
      'Algorithm & Model Development',
      'Code Review & Debugging',
      'Documentation & Report Writing',
      'Presentation Preparation',
    ],
    cta: 'Begin Your Project',
  },
];

export default function ServicesPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">
          Our Mentorship Services
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground md:text-lg">
          We offer a suite of services designed to support you at every critical
          stage of your research and project development.
        </p>
      </div>

      <Tabs defaultValue="topic-selection" className="mt-12">
        <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 h-auto md:h-12">
          {services.map((service) => (
            <TabsTrigger
              key={service.value}
              value={service.value}
              className="py-2.5 md:py-0"
            >
              {service.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {services.map((service) => (
          <TabsContent key={service.value} value={service.value} className="mt-8">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h2 className="font-headline text-3xl font-bold">
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <h3 className="font-headline text-xl font-semibold">
                  What's Included:
                </h3>
                <ul className="space-y-3">
                  {service.includes.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent mt-1 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  asChild
                >
                  <Link href="/contact">{service.cta}</Link>
                </Button>
              </div>
              <div className="rounded-lg bg-muted/50 p-6 md:p-8 sticky top-24">
                {service.component ? (
                  service.component
                ) : (
                  <div className="text-center">
                    <h3 className="font-headline text-xl font-bold">
                      Get Started
                    </h3>
                    <p className="text-muted-foreground mt-2">
                      Ready to take the next step? Contact us to get matched with a
                      mentor.
                    </p>
                    <Button className="mt-6" asChild>
                      <Link href="/contact">Contact Us</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
