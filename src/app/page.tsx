import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Sparkles, CheckCircle2, Briefcase, ShieldCheck, Rocket, Bot } from 'lucide-react';
import { PRINCIPLES } from '@/lib/constants';

// A simple header component for the landing page
function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold text-foreground">Farid Growth Engine</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost">Log In</Button>
          </Link>
          <Link href="/signup">
            <Button>Sign Up</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

// A simple footer component
function LandingFooter() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-center gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <p className="text-center text-sm leading-loose text-muted-foreground">
          Built to showcase the power of strategic growth.
        </p>
      </div>
    </footer>
  );
}


export default function LandingPage() {
  const products = [
    {
      icon: Briefcase,
      title: "FreelanceFlow",
      description: "A B2B SaaS platform for businesses to build and manage their own trusted freelance hiring ecosystem.",
    },
    {
      icon: ShieldCheck,
      title: "SimuGuard",
      description: "An enterprise-grade platform for simulating complex cybersecurity threats and training response teams.",
    },
     {
      icon: Rocket,
      title: "MuseVerse",
      description: "AI-driven video generation for content creators and marketing agencies.",
    },
     {
      icon: Bot,
      title: "AI Portfolio & Blogging",
      description: "AI-powered portfolio & blog generation to build a personal brand effortlessly.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <LandingHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="container text-center">
            <div className="mx-auto max-w-3xl">
               <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                The Farid Growth Engine
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                An actionable roadmap for building and scaling a portfolio of B2B and B2C applications, grounded in trust, quality, and long-term value.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link href="/signup">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline">View Dashboard</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="bg-secondary py-20 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Core Principles</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Guiding every decision we make.
              </p>
            </div>
            <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 md:grid-cols-3">
              {PRINCIPLES.map((principle) => (
                <Card key={principle.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <CheckCircle2 className="h-6 w-6" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <CardTitle className="text-xl">{principle.title}</CardTitle>
                    <CardDescription>{principle.description}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20 md:py-24">
            <div className="container">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Our Portfolio of Apps</h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Innovative solutions for modern challenges.
                    </p>
                </div>
                <div className="mx-auto mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <Card key={product.title}>
                            <CardHeader className="items-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                    <product.icon className="h-8 w-8" />
                                </div>
                            </CardHeader>
                            <CardContent className="text-center">
                                <CardTitle className="mb-2 text-xl">{product.title}</CardTitle>
                                <CardDescription>{product.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
        
        {/* Final CTA */}
        <section className="bg-secondary py-20 md:py-24">
          <div className="container text-center">
            <div className="mx-auto max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Ready to Explore the Future?</h2>
              <p className="mt-4 text-lg leading-8 text-muted-foreground">
                Join us and see how we're building the next generation of applications. Create an account to explore the full dashboard.
              </p>
              <div className="mt-10">
                <Link href="/signup">
                  <Button size="lg">
                    Sign Up for Free
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
