"use client";

import React, { useState } from 'react';
import { recommendPrograms, type AiPathNavigatorToolOutput } from '@/ai/flows/ai-path-navigator-tool';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2, SendHorizontal, RotateCcw, BrainCircuit } from 'lucide-react';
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
    <section className="section-padding">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 md:p-16 shadow-2xl shadow-primary/5 border border-gray-100 relative overflow-hidden">
        {/* Decorative AI Circuit Pattern */}
        <div className="absolute -top-10 -right-10 opacity-5 text-primary">
          <BrainCircuit size={200} />
        </div>
        
        <div className="text-center mb-12 relative z-10">
          <Badge className="bg-primary text-white mb-6 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            AI MENTOR
          </Badge>
          <h2 className="text-4xl font-bold text-[#1a2b3c] mb-4">
            Confused about your <span className="text-primary">Learning Path?</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Let our AI-powered advisor analyze your career goals and business challenges to suggest the most impactful training modules for you.
          </p>
        </div>

        {!result ? (
          <div className="space-y-6 relative z-10">
            <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
              <Textarea
                placeholder="Tell us about your industry, team size, and the specific skill gaps you're noticing..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="bg-transparent border-none text-gray-700 min-h-[160px] text-lg focus-visible:ring-0 resize-none"
              />
            </div>
            <Button 
              onClick={handleRecommend} 
              disabled={loading || !query.trim()}
              className="w-full h-16 text-xl bg-primary hover:bg-primary/90 text-white transition-all font-bold rounded-xl shadow-xl shadow-primary/20"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-3 animate-spin" />
                  Analyzing Skills...
                </>
              ) : (
                <>
                  <Sparkles className="mr-3 h-6 w-6" />
                  Get AI Recommendations
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 relative z-10">
            <div className="mb-10 p-8 bg-primary/5 rounded-2xl border border-primary/10">
              <h4 className="text-primary font-bold mb-2 flex items-center gap-2">
                <BrainCircuit size={18} />
                AI Analysis Summary
              </h4>
              <p className="text-gray-700 leading-relaxed font-medium italic">
                "{result.justification}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {result.recommendations.map((rec, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-primary/30 transition-all">
                  <h5 className="text-lg font-bold text-[#1a2b3c] mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {rec.name}
                  </h5>
                  <p className="text-sm text-gray-500 leading-relaxed">{rec.reason}</p>
                </div>
              ))}
            </div>

            <Button variant="outline" onClick={reset} className="w-full h-14 border-gray-200 text-gray-500 hover:text-primary hover:border-primary transition-all font-bold rounded-xl">
              <RotateCcw className="mr-2 h-5 w-5" />
              Ask Something Else
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}