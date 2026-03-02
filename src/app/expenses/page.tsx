"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { recentTransactions, categories } from "@/lib/mock-data";
import { Receipt, Search, Filter, Plus, CalendarIcon, MoreVertical, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function ExpensesPage() {
  const [transactions, setTransactions] = useState(recentTransactions);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter(t => 
    t.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mx-auto p-4 md:p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Expenses</h1>
          <p className="text-muted-foreground">Keep track of every penny and manage your spending history.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="hidden sm:flex">
            <Filter className="h-4 w-4 mr-2" /> Filter
          </Button>
          <Button className="rounded-full">
            <Plus className="h-4 w-4 mr-2" /> Log Expense
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Log Expense Form */}
        <Card className="lg:col-span-1 h-fit shadow-sm border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="font-headline">Quick Log</CardTitle>
            <CardDescription>Record a new expense instantly.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount ($)</Label>
              <Input id="amount" type="number" placeholder="0.00" className="text-lg font-bold" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="desc">Description</Label>
              <Input id="desc" placeholder="e.g. Morning Coffee" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(cat => (
                    <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
            <Button className="w-full mt-2 rounded-lg font-bold shadow-md shadow-primary/20">Save Transaction</Button>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by description or category..." 
              className="pl-10 h-12 rounded-xl shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <Card className="shadow-sm border-none bg-transparent shadow-none">
            <CardContent className="p-0">
              <div className="space-y-3">
                {filteredTransactions.map((tx) => (
                  <Card key={tx.id} className="group hover:border-primary/50 transition-all hover:shadow-md cursor-pointer">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <Receipt className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="font-bold text-lg">{tx.description}</div>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="font-normal text-[10px] uppercase tracking-wider">{tx.category}</Badge>
                            <span className="text-xs text-muted-foreground flex items-center">
                              <CalendarIcon className="h-3 w-3 mr-1" /> {tx.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-xl font-black text-right">
                          -${tx.amount.toFixed(2)}
                        </div>
                        <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreVertical className="h-4 w-4 text-muted-foreground" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {filteredTransactions.length === 0 && (
                  <div className="text-center py-20 border-2 border-dashed rounded-3xl">
                    <Receipt className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
                    <p className="text-muted-foreground text-lg">No transactions found matching your criteria.</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}