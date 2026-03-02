"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { categories, recentTransactions } from "@/lib/mock-data";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Receipt, TrendingUp, Wallet, AlertCircle, Plus, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export default function Dashboard() {
  const totalSpent = recentTransactions.reduce((acc, tx) => acc + tx.amount, 0);
  const totalBudget = categories.reduce((acc, cat) => acc + cat.budget, 0);
  const budgetProgress = (totalSpent / totalBudget) * 100;

  const pieData = categories.map(cat => ({
    name: cat.name,
    value: recentTransactions
      .filter(tx => tx.category === cat.name)
      .reduce((acc, tx) => acc + tx.amount, 0),
    fill: cat.color
  }));

  const chartConfig = {
    amount: {
      label: "Amount Spent",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Good morning, Alex</h1>
          <p className="text-muted-foreground">Here's your financial overview for March 2024.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button size="lg" className="rounded-full shadow-lg" asChild>
            <Link href="/expenses">
              <Plus className="h-5 w-5 mr-2" /> Add Expense
            </Link>
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Total Monthly Spending</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-accent font-semibold flex items-center gap-1 inline-flex">
                <TrendingUp className="h-3 w-3" /> +12.5% 
              </span> from last month
            </p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Budget Remaining</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${(totalBudget - totalSpent).toFixed(2)}</div>
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span>Monthly Budget Progress</span>
                <span className="font-semibold">{Math.round(budgetProgress)}%</span>
              </div>
              <Progress value={budgetProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-accent/20 bg-accent/5">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertCircle className="h-4 w-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1 Anomaly</div>
            <p className="text-sm text-accent mt-2 font-medium">
              A high spending alert in "Dining Out" detected.
            </p>
            <Button variant="link" size="sm" className="px-0 text-accent font-semibold h-auto mt-2" asChild>
              <Link href="/insights">View Details <ChevronRight className="h-4 w-4 ml-1" /></Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Spending by Category</CardTitle>
            <CardDescription>Breakdown of your current monthly expenses.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="font-headline">Budget Adherence</CardTitle>
            <CardDescription>How you're tracking against your category limits.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categories.map(c => ({
                name: c.name,
                Spent: recentTransactions.filter(t => t.category === c.name).reduce((a, b) => a + b.amount, 0),
                Budget: c.budget
              }))}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} />
                <YAxis hide />
                <Tooltip />
                <Legend />
                <Bar dataKey="Spent" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Budget" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="shadow-sm overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
          <div>
            <CardTitle className="font-headline">Recent Transactions</CardTitle>
            <CardDescription>Your latest spending activities across all categories.</CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/expenses">View All Transactions</Link>
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {recentTransactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Receipt className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">{tx.description}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-2">
                      <span>{tx.category}</span>
                      <span>•</span>
                      <span>{tx.date}</span>
                    </div>
                  </div>
                </div>
                <div className="text-lg font-bold">
                  -${tx.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}