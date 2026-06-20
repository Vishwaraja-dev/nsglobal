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
    <section id="ai-advisor" className="section-padding bg-[#0A0F1E] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4F46E5]/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/20 mb-8 px-6 py-2 rounded-none text-[10px] font-bold uppercase tracking-[0.4em]">
            Intelligent Guidance
          </Badge>
          <h2 className="text-5xl md:text-7xl font-medium text-white mb-8 font-serif leading-tight">
            The <span className="italic text-[#D4AF37]">AI Mentor</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-xl font-light font-sans leading-relaxed">
            Allow our advanced advisor to analyze your career trajectory and team dynamics to architect the perfect learning path.
          </p>
        </div>

        {!result ? (
          <div className="space-y-10 animate-in fade-in duration-1000">
            <div className="bg-white/5 backdrop-blur-xl rounded-none border border-white/10 p-1">
              <Textarea
                placeholder="Describe your organizational challenges, team size, and the specific skill gaps you've identified..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent border-none text-white min-h-[220px] text-xl font-light focus-visible:ring-0 resize-none p-10 placeholder:text-white/20"
              />
            </div>
            <div className="flex justify-center">
              <Button 
                onClick={handleRecommend} 
                disabled={loading || !query.trim()}
                className="h-18 px-16 text-base bg-[#D4AF37] hover:bg-[#D4AF37]/90 text-white transition-all font-bold rounded-full shadow-[0_15px_40px_rgba(212,175,55,0.2)] shimmer-btn"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-3 animate-spin h-6 w-6" />
                    Architecting Path...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-3 h-6 w-6" />
                    Generate Bespoke Recommendation
                  </>
                )}
              </Button>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="mb-16 p-12 bg-white/5 backdrop-blur-md rounded-none border border-white/10">
              <h4 className="text-[#D4AF37] font-bold mb-6 flex items-center gap-4 uppercase tracking-[0.3em] text-[11px]">
                <BrainCircuit size={18} />
                The Justification
              </h4>
              <p className="text-white font-serif text-3xl leading-relaxed italic font-light">
                "{result.justification}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {result.recommendations.map((rec, i) => (
                <div key={i} className="bg-white/5 p-10 border border-white/10 hover:border-[#D4AF37]/30 transition-all group">
                  <h5 className="text-2xl font-serif text-white mb-4 italic group-hover:text-[#D4AF37] transition-colors">
                    {rec.name}
                  </h5>
                  <p className="text-sm text-white/40 leading-relaxed font-light">{rec.reason}</p>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button variant="ghost" onClick={reset} className="text-white/50 hover:text-[#D4AF37] hover:bg-transparent font-bold uppercase tracking-widest text-[11px] gap-3">
                <RotateCcw className="h-4 w-4" />
                New Consultation
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
