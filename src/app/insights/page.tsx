"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, AlertTriangle, TrendingDown, RefreshCcw, CheckCircle2, Lightbulb } from 'lucide-react';
import { recentTransactions, categories, spendingHistory } from '@/lib/mock-data';
import { detectSpendingAnomalies, SpendingAnomalyDetectionOutput } from '@/ai/flows/spending-anomaly-detection-flow';
import { getBudgetAdjustmentSuggestions, BudgetAdjustmentSuggestionsOutput } from '@/ai/flows/budget-adjustment-suggestions-flow';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export default function InsightsPage() {
  const [loading, setLoading] = useState(true);
  const [anomalies, setAnomalies] = useState<SpendingAnomalyDetectionOutput | null>(null);
  const [suggestions, setSuggestions] = useState<BudgetAdjustmentSuggestionsOutput | null>(null);

  const fetchInsights = async () => {
    setLoading(true);
    try {
      const avgSpending: Record<string, number> = {};
      categories.forEach(cat => {
        const catSpent = spendingHistory
          .filter(h => h.category === cat.name)
          .reduce((acc, curr) => acc + curr.amount, 0);
        avgSpending[cat.name] = catSpent / 2; // Simulating 2 months average
      });

      const [anomalyResult, suggestionsResult] = await Promise.all([
        detectSpendingAnomalies({
          currentTransactions: recentTransactions.map(t => ({
            id: t.id,
            amount: t.amount,
            category: t.category,
            date: t.date,
            description: t.description
          })),
          averageMonthlySpendingByCategory: avgSpending
        }),
        getBudgetAdjustmentSuggestions({
          spendingHistory: spendingHistory,
          currentBudgets: categories.map(c => ({ category: c.name, limit: c.budget })),
          financialGoals: "I want to save more for a new house and reduce unnecessary dining out."
        })
      ]);

      setAnomalies(anomalyResult);
      setSuggestions(suggestionsResult);
    } catch (error) {
      console.error("AI Insight Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-2">
            <Sparkles className="h-4 w-4" />
            PocketWise Intelligence
          </div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">AI Insights</h1>
          <p className="text-muted-foreground">Smart analysis of your spending habits and personalized budget recommendations.</p>
        </div>
        <Button onClick={fetchInsights} disabled={loading} variant="outline" className="rounded-full">
          <RefreshCcw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
          Refresh Analysis
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Anomaly Detection Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 font-headline">
            <AlertTriangle className="h-5 w-5 text-accent" />
            Spending Anomalies
          </h2>
          {loading ? (
            Array(2).fill(0).map((_, i) => (
              <Card key={i} className="shadow-sm">
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6" />
                </CardContent>
              </Card>
            ))
          ) : (
            anomalies?.anomalousTransactions.map((tx, i) => (
              <Card key={i} className="border-accent/20 bg-accent/5 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{tx.description}</CardTitle>
                    <Badge variant="destructive">${tx.amount.toFixed(2)}</Badge>
                  </div>
                  <CardDescription className="flex items-center gap-2">
                    <span>{tx.category}</span>
                    <span>•</span>
                    <span>{tx.date}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm font-medium text-accent">Reason: {tx.reason}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" size="sm" className="w-full border-accent/20 text-accent hover:bg-accent hover:text-white">
                    Flag as Correct
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
          {!loading && anomalies?.anomalousTransactions.length === 0 && (
            <div className="p-8 text-center bg-muted/30 rounded-3xl border-2 border-dashed">
               <CheckCircle2 className="h-10 w-10 text-primary/30 mx-auto mb-3" />
               <p className="text-muted-foreground">No unusual spending detected this period.</p>
            </div>
          )}
        </div>

        {/* Budget Suggestions Section */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2 font-headline">
            <TrendingDown className="h-5 w-5 text-primary" />
            Recommended Adjustments
          </h2>
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <Card key={i} className="shadow-sm">
                <CardContent className="pt-6">
                  <Skeleton className="h-4 w-1/4 mb-4" />
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))
          ) : (
            suggestions?.suggestions.map((s, i) => (
              <Card key={i} className="shadow-sm border-primary/20 hover:border-primary transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">{s.category}</Badge>
                    <div className="text-sm font-bold flex items-center gap-1">
                      New Suggested Limit: <span className="text-primary text-lg">${s.suggestedLimit}</span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Lightbulb className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground italic leading-relaxed">
                      "{s.reasoning}"
                    </p>
                  </div>
                </CardContent>
                <CardFooter className="pt-0">
                  <Button className="w-full rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white border-none shadow-none">
                    Apply Adjustment
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// Simple helper because it was missing in scope
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}