import React from 'react';
import { Search, MapPin, PieChart, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onViewChange?: (view: 'landing' | 'analyzer' | 'gst' | 'map') => void;
}

export default function LandingPage({ onGetStarted, onViewChange }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative pt-32 pb-48 md:pb-64 bg-background overflow-hidden">
        {/* Desktop Image - Right aligned, bleeds to edge */}
        <div className="absolute top-0 right-0 bottom-0 w-full md:w-1/2 lg:w-[45%] hidden md:block">
           <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop")' }}
          >
            {/* Soft fade on the left edge of the image to blend with background */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent"></div>
          </div>
        </div>
        
        {/* Mobile background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat md:hidden opacity-10" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop")' }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-4 z-20">
          <div className="max-w-2xl md:w-[60%] md:pr-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen Financial Intelligence
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight mb-6 font-heading leading-[1.1]">
              Finance Built For <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Your Tomorrow.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 font-medium max-w-lg leading-relaxed">
              Empower your business with AI-driven balance sheet analysis, real-time GST verification, and smart location services.
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <button 
                onClick={onGetStarted} 
                className="bg-primary text-primary-foreground px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/25 flex items-center gap-2"
              >
                Launch
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="text-foreground font-semibold text-sm hover:bg-muted px-8 py-3.5 rounded-full transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Cards Section */}
      <div className="max-w-7xl mx-auto px-4 -mt-24 md:-mt-32 relative z-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Balance Sheet */}
          <div className="group relative bg-card rounded-3xl border border-border/50 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <PieChart className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3 font-heading">Balance Sheet Analysis</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed flex-1">
              Extract key metrics, generate AI projections, and chat with your financial data instantly.
            </p>
            
            {/* Visual Element */}
            <div className="mb-8 p-6 bg-muted/30 rounded-2xl border border-border/50">
              <div className="flex items-end justify-between gap-3 h-24">
                <div className="w-full bg-primary/20 rounded-t-lg h-[40%] relative group-hover:bg-primary/30 transition-colors"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-muted-foreground">'22</div></div>
                <div className="w-full bg-primary/40 rounded-t-lg h-[70%] relative group-hover:bg-primary/50 transition-colors"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-medium text-muted-foreground">'23</div></div>
                <div className="w-full bg-primary rounded-t-lg h-[100%] relative shadow-[0_0_15px_rgba(109,40,217,0.3)]"><div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-primary">'24</div></div>
              </div>
            </div>

            <button 
              onClick={() => onViewChange ? onViewChange('analyzer') : onGetStarted()} 
              className="w-full bg-foreground text-background hover:bg-primary hover:text-primary-foreground py-3.5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            >
              Analyze Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Location */}
          <div className="group relative bg-card rounded-3xl border border-border/50 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <MapPin className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-2xl font-bold mb-3 font-heading">Location Viewer</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed flex-1">
              View and explore locations using latitude and longitude coordinates on an interactive map.
            </p>
            
            {/* Visual Element */}
            <div className="mb-8 p-4 bg-muted/30 rounded-2xl border border-border/50 relative overflow-hidden h-36 flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary to-transparent"></div>
              <div className="relative z-10 flex flex-col items-center gap-2 bg-background/90 backdrop-blur-md px-5 py-3 rounded-xl border shadow-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-secondary" />
                  <span className="text-xs font-mono text-muted-foreground">28.6139° N, 77.2090° E</span>
                </div>
                <div className="w-2.5 h-2.5 bg-secondary rounded-full animate-pulse"></div>
              </div>
            </div>

            <button 
              onClick={() => onViewChange ? onViewChange('map') : onGetStarted()} 
              className="w-full bg-foreground text-background hover:bg-secondary hover:text-secondary-foreground py-3.5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            >
              View Map
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Verification */}
          <div className="group relative bg-card rounded-3xl border border-border/50 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <Search className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-3 font-heading">GST Verification</h3>
            <p className="text-muted-foreground mb-8 leading-relaxed flex-1">
              Instantly verify business compliance, promoters, and filing history with a single click.
            </p>
            
            {/* Visual Element */}
            <div className="mb-8 p-5 bg-muted/30 rounded-2xl border border-border/50 h-36 flex flex-col justify-center">
              <div className="bg-background rounded-xl border p-3 flex items-center gap-3 shadow-sm mb-3">
                <Search className="w-4 h-4 text-muted-foreground" />
                <div className="h-2 w-24 bg-muted rounded-full"></div>
              </div>
              <div className="bg-background rounded-xl border p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div className="w-full">
                    <div className="h-2.5 w-20 bg-foreground/20 rounded-full mb-2"></div>
                    <div className="h-2 w-12 bg-muted rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => onViewChange ? onViewChange('gst') : onGetStarted()} 
              className="w-full bg-foreground text-background hover:bg-accent hover:text-accent-foreground py-3.5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
            >
              Verify GSTIN
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
