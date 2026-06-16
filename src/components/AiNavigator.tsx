
"use client";

import React, { useState } from 'react';
import { recommendPrograms, type AiPathNavigatorToolOutput } from '@/ai/flows/ai-path-navigator-tool';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2, SendHorizontal, RotateCcw } from 'lucide-react';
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
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <div className="glass-panel p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={120} className="text-accent" />
        </div>
        
        <div className="text-center mb-10">
          <Badge variant="outline" className="font-code text-accent border-accent/30 mb-4 tracking-widest">
            AI PATH NAVIGATOR
          </Badge>
          <h2 className="text-4xl md:text-5xl font-headline font-bold gold-gradient-text mb-4">
            Find Your Perfect Path
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Describe your team's challenges or your professional goals, and our AI consultant will recommend the ideal training programs from our catalog.
          </p>
        </div>

        {!result ? (
          <div className="space-y-6">
            <Textarea
              placeholder="e.g., 'We are an IT startup struggling with leadership transition and team collaboration in a remote environment...'"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-white/5 border-white/10 text-white min-h-[150px] text-lg focus:ring-accent/50 focus:border-accent"
            />
            <Button 
              onClick={handleRecommend} 
              disabled={loading || !query.trim()}
              className="w-full h-14 text-lg bg-gradient-to-r from-accent to-secondary hover:opacity-90 transition-all font-semibold"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 animate-spin" />
                  Consulting AI Specialist...
                </>
              ) : (
                <>
                  <SendHorizontal className="mr-2 h-5 w-5" />
                  Get Personalized Recommendations
                </>
              )}
            </Button>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
              <p className="text-white italic leading-relaxed">
                "{result.justification}"
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {result.recommendations.map((rec, i) => (
                <Card key={i} className="bg-white/5 border-white/10 hover:border-accent/50 transition-colors">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xl font-headline text-accent">{rec.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-white/70 leading-relaxed">{rec.reason}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button variant="outline" onClick={reset} className="w-full border-white/20 text-white hover:bg-white/5">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Another Search
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
