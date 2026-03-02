"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { categories, recentTransactions } from "@/lib/mock-data";
import { Progress } from "@/components/ui/progress";
import { Plus, Pencil, Wallet, MoreHorizontal, Settings2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function BudgetsPage() {
  const [budgetList, setBudgetList] = useState(categories);

  const calculateSpent = (categoryName: string) => {
    return recentTransactions
      .filter(tx => tx.category === categoryName)
      .reduce((acc, tx) => acc + tx.amount, 0);
  };

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Budgets & Categories</h1>
          <p className="text-muted-foreground">Manage your spending targets and categorize your transactions.</p>
        </div>
        <Button className="rounded-full shadow-lg">
          <Plus className="h-4 w-4 mr-2" /> Create Category
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {budgetList.map((category) => {
          const spent = calculateSpent(category.name);
          const percent = Math.min((spent / category.budget) * 100, 100);
          const isOver = spent > category.budget;

          return (
            <Card key={category.id} className="group hover:shadow-xl transition-all duration-300 border-none bg-white">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="h-4 w-4 rounded-full" 
                      style={{ backgroundColor: category.color }} 
                    />
                    <CardTitle className="text-xl font-bold font-headline">{category.name}</CardTitle>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription>Target: ${category.budget} / month</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">Spent this month</div>
                      <div className={cn("text-2xl font-black", isOver ? "text-accent" : "text-foreground")}>
                        ${spent.toFixed(2)}
                      </div>
                    </div>
                    <Badge variant={isOver ? "destructive" : "secondary"}>
                      {isOver ? "Over Budget" : `${Math.round(percent)}% used`}
                    </Badge>
                  </div>
                  <Progress 
                    value={percent} 
                    className="h-3" 
                    indicatorClassName={isOver ? "bg-accent" : "bg-primary"}
                  />
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xs text-muted-foreground italic">
                      {isOver 
                        ? `You are $${(spent - category.budget).toFixed(2)} over limit` 
                        : `$${(category.budget - spent).toFixed(2)} left to spend`
                      }
                    </span>
                    <Button variant="ghost" size="sm" className="h-7 text-xs px-2 hover:bg-secondary">
                      <Settings2 className="h-3 w-3 mr-1" /> Adjust
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}

        {/* Add New Category Placeholder */}
        <button className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-muted-foreground/20 hover:border-primary/50 hover:bg-primary/5 transition-all group min-h-[220px]">
          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/20 transition-colors mb-4">
            <Plus className="h-6 w-6 text-muted-foreground group-hover:text-primary" />
          </div>
          <span className="font-bold text-muted-foreground group-hover:text-primary">Add New Category</span>
          <span className="text-xs text-muted-foreground mt-1">Define more spending areas</span>
        </button>
      </div>

      {/* Global Setting Suggestion */}
      <Card className="bg-primary text-primary-foreground overflow-hidden relative border-none shadow-2xl mt-12">
        <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 skew-x-12 translate-x-1/2"></div>
        <CardContent className="p-8 md:p-12 relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="text-3xl font-bold font-headline mb-4">Optimize your financial goals</h2>
            <p className="text-lg opacity-90 max-w-xl">
              Setting realistic budgets is the first step to financial freedom. PocketWise AI can help you calculate optimal limits based on your previous year's performance.
            </p>
          </div>
          <Button size="lg" variant="secondary" className="rounded-full h-12 px-8 font-bold">
            Run AI Budget Planner
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// Simple helper
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}