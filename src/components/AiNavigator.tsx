"use client";

import React, { useState } from 'react';
import { recommendPrograms, type AiPathNavigatorToolOutput } from '@/ai/flows/ai-path-navigator-tool';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2, RotateCcw, BrainCircuit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function AiNavigator() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiPathNavigatorToolOutput | null>(null);

  const handleRecommend = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const data = await recommendPrograms({ userQuery: query });
      setResult(data);
    } catch (error) {
      console.error("AI Recommendation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setQuery('');
    setResult(null);
  };

  return (
    <section id="ai-advisor" className="section-padding relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-24 space-y-8">
          <Badge className="bg-secondary/10 text-secondary border-secondary/20 px-8 py-2 rounded-none text-[10px] font-bold uppercase tracking-[0.5em]">
            Neural Guidance
          </Badge>
          <h2 className="text-5xl md:text-7xl font-medium text-foreground mb-8 font-serif leading-tight">
            The <span className="italic text-primary">AI Mentor</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-xl font-light leading-relaxed">
            Allow our advanced advisor to analyze your career trajectory and team dynamics to architect the perfect learning path.
          </p>
        </div>

        {!result ? (
          <div className="space-y-12 animate-in fade-in duration-1000">
            <div className="bg-white rounded-none border border-slate-200 p-2 shadow-sm">
              <Textarea
                placeholder="Describe your organizational challenges, team size, and the specific skill gaps you've identified..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent border-none text-foreground min-h-[250px] text-xl font-light focus-visible:ring-0 resize-none p-12 placeholder:text-muted-foreground/30"
              />
            </div>
            <div className="flex justify-center">
              <Button 
                onClick={handleRecommend} 
                disabled={loading || !query.trim()}
                className="h-20 px-16 text-base bg-secondary hover:bg-secondary/90 text-white transition-all font-bold rounded-none shadow-xl shadow-secondary/20 shimmer-btn uppercase tracking-[0.2em]"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-3 animate-spin h-6 w-6" />
                    Analyzing Data...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-3 h-6 w-6" />
                    Generate Architecture
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="mb-16 p-16 bg-white rounded-none border border-slate-200 shadow-sm">
              <h4 className="text-secondary font-bold mb-8 flex items-center gap-4 uppercase tracking-[0.4em] text-[10px]">
                <BrainCircuit size={18} />
                Strategic Rationale
              </h4>
              <p className="text-foreground font-serif text-3xl leading-relaxed italic font-light">
                "{result.justification}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {result.recommendations.map((rec, i) => (
                <div key={i} className="bg-white p-12 border border-slate-100 hover:border-primary/40 transition-all group shadow-sm">
                  <h5 className="text-2xl font-serif text-foreground mb-6 italic group-hover:text-primary transition-colors">
                    {rec.name}
                  </h5>
                  <p className="text-sm text-muted-foreground leading-relaxed font-light">{rec.reason}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button variant="ghost" onClick={reset} className="text-muted-foreground hover:text-secondary hover:bg-transparent font-bold uppercase tracking-[0.5em] text-[10px] gap-4">
                <RotateCcw className="h-4 w-4" />
                New Consultation Cycle
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}