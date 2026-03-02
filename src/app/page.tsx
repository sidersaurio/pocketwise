import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Sparkles, TrendingUp, Wallet } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20 overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-4 pt-20 pb-32 md:pt-32 md:pb-48">
        <div className="container mx-auto flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-6 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Financial Insights</span>
          </div>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl font-headline mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Take Control of Your <span className="text-primary italic">Financial Future</span> with PocketWise
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground sm:text-xl mb-10 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
            A smart, intuitive expense manager designed to help you save more, spend wiser, and understand your money better with generative AI insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <Button size="lg" asChild className="rounded-full h-12 px-8 text-lg font-semibold shadow-xl hover:shadow-primary/20 transition-all">
              <Link href="/dashboard">Get Started Free <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-full h-12 px-8 text-lg font-semibold hover:bg-muted/50 transition-all">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>

        {/* Hero Background Decor */}
        <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 bg-primary/20 blur-[120px] rounded-full opacity-30"></div>
        <div className="absolute top-1/4 right-0 -z-10 h-[400px] w-[400px] bg-accent/20 blur-[100px] rounded-full opacity-20"></div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold sm:text-5xl font-headline mb-4">Why users trust PocketWise</h2>
          <p className="text-muted-foreground text-lg">Powerful features built for clarity and efficiency.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Real-time Dashboard",
              desc: "Get an instant overview of your net worth, spending trends, and budget health in a modular, customizable layout.",
              icon: Zap,
              color: "bg-primary/10 text-primary"
            },
            {
              title: "Smart Budgeting",
              desc: "Set monthly goals for any category and track your progress with beautiful interactive visualizations.",
              icon: TrendingUp,
              color: "bg-accent/10 text-accent"
            },
            {
              title: "Anomaly Detection",
              desc: "Our AI engine flags unusual transactions and suggests personalized budget shifts based on your history.",
              icon: Sparkles,
              color: "bg-cyan-500/10 text-cyan-500"
            }
          ].map((feature, i) => (
            <div key={i} className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
              <div className={cn("mb-6 flex h-12 w-12 items-center justify-center rounded-xl", feature.color)}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-3 text-xl font-bold font-headline">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl font-bold font-headline mb-6 leading-tight">Everything you need to <br/><span className="text-primary">Master your money</span></h2>
            <div className="space-y-4">
              {[
                "Secure data encryption & privacy focus",
                "Instant expense categorization",
                "Cross-device synchronization",
                "Detailed monthly financial reports"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" />
                  <span className="text-lg font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-2xl border bg-muted">
               <Image 
                src="https://picsum.photos/seed/pocketwise-hero/800/600" 
                alt="PocketWise App Dashboard" 
                width={800}
                height={600}
                className="object-cover"
                data-ai-hint="finance dashboard"
               />
            </div>
            <div className="absolute -bottom-6 -right-6 h-32 w-32 bg-accent rounded-2xl -z-10 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 text-center">
        <div className="rounded-3xl bg-primary px-8 py-16 text-primary-foreground shadow-2xl md:px-16 md:py-24 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="mb-6 text-4xl font-bold sm:text-6xl font-headline">Ready to start saving?</h2>
            <p className="mb-10 text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of users who have improved their financial health with PocketWise. Sign up today and get your first AI insight instantly.
            </p>
            <Button size="lg" variant="secondary" asChild className="rounded-full h-14 px-10 text-xl font-bold shadow-lg hover:scale-105 transition-all">
              <Link href="/dashboard">Create My Account</Link>
            </Button>
          </div>
          {/* Abstract background shapes */}
          <div className="absolute top-0 right-0 h-64 w-64 bg-white/10 blur-3xl rounded-full"></div>
          <div className="absolute bottom-0 left-0 h-48 w-48 bg-accent/20 blur-2xl rounded-full"></div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 border-t text-center text-muted-foreground">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Wallet className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary font-headline">PocketWise</span>
        </div>
        <p>© 2024 PocketWise Financial Services. Built for smart savers.</p>
      </footer>
    </div>
  );
}
