import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  accounts,
  cards,
  transactions,
  billPayments,
  currentUser,
  formatCurrency,
  formatDate,
} from '@/data/bankingData';
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  CreditCard,
  TrendingUp,
  Activity,
  ArrowRight,
  Zap,
  Shield,
  Clock,
} from 'lucide-react';

export function DashboardPage() {
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
  const totalCardLimit = cards.reduce((sum, card) => sum + card.dailyLimit, 0);

  const recentTransactions = transactions.slice(0, 5);
  const pendingBills = billPayments.filter((bill) => bill.status === 'pending');

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            Welcome back, {currentUser.name.split(' ')[0]}!
          </h2>
          <p className="text-muted-foreground">
            Here's what's happening with your accounts today.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/transfers">
            <Button className="gap-2">
              <ArrowUpRight className="w-4 h-4" />
              Send Money
            </Button>
          </Link>
          <Link to="/cards">
            <Button variant="outline" className="gap-2">
              <CreditCard className="w-4 h-4" />
              Manage Cards
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-primary to-primary/80 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Balance</p>
                <p className="text-2xl font-bold mt-1">
                  {formatCurrency(totalBalance)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Active Cards</p>
                <p className="text-2xl font-bold mt-1">{cards.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Monthly Income</p>
                <p className="text-2xl font-bold mt-1 text-green-600">
                  {formatCurrency(350000)}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Transactions</p>
                <p className="text-2xl font-bold mt-1">{transactions.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Activity className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Accounts Overview */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>My Accounts</CardTitle>
              <CardDescription>Overview of all your accounts</CardDescription>
            </div>
            <Link to="/accounts">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Wallet className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {account.accountType === 'savings'
                          ? 'Savings Account'
                          : account.accountType === 'current'
                          ? 'Current Account'
                          : 'Fixed Deposit'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {account.accountNumber.slice(-8)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">
                      {formatCurrency(account.balance)}
                    </p>
                    <p className="text-sm text-green-600 flex items-center justify-end gap-1">
                      <Zap className="w-3 h-3" />
                      Active
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link to="/transfers">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <ArrowUpRight className="w-5 h-5 text-primary" />
                  Send Money
                </Button>
              </Link>
              <Link to="/transfers">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <ArrowDownRight className="w-5 h-5 text-green-600" />
                  Request Money
                </Button>
              </Link>
              <Link to="/bills">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <Clock className="w-5 h-5 text-orange-600" />
                  Pay Bills
                </Button>
              </Link>
              <Link to="/products">
                <Button variant="outline" className="w-full justify-start gap-3 h-12">
                  <Shield className="w-5 h-5 text-blue-600" />
                  Explore Products
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Transactions */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest account activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'credit'
                          ? 'bg-green-100'
                          : 'bg-red-100'
                      }`}
                    >
                      {transaction.type === 'credit' ? (
                        <ArrowDownRight className="w-5 h-5 text-green-600" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {transaction.merchant} • {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>
                  <p
                    className={`font-medium ${
                      transaction.type === 'credit'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'credit' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Bills */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Bills</CardTitle>
              <CardDescription>Upcoming payment due dates</CardDescription>
            </div>
            <Link to="/bills">
              <Button variant="ghost" size="sm" className="gap-1">
                Pay Now <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            {pendingBills.length > 0 ? (
              <div className="space-y-4">
                {pendingBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-orange-50 dark:bg-orange-950/20"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                        <Clock className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <p className="font-medium">{bill.billerName}</p>
                        <p className="text-sm text-muted-foreground">
                          Due: {formatDate(bill.dueDate)}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold">{formatCurrency(bill.amount)}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Shield className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <p className="font-medium">All Bills Paid!</p>
                <p className="text-sm text-muted-foreground">
                  You have no pending bills
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* My Cards Preview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>My Cards</CardTitle>
            <CardDescription>Your active debit and credit cards</CardDescription>
          </div>
          <Link to="/cards">
            <Button variant="ghost" size="sm" className="gap-1">
              Manage Cards <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {cards.slice(0, 3).map((card) => (
              <div
                key={card.id}
                className="relative overflow-hidden rounded-xl p-6 text-white"
                style={{ background: card.cardColor }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-sm font-medium opacity-80">
                      {card.cardType === 'debit' ? 'Debit Card' : 'Credit Card'}
                    </span>
                    <span className="text-sm uppercase">{card.brand}</span>
                  </div>
                  <p className="text-lg font-mono mb-4">
                    •••• •••• •••• {card.cardNumber.slice(-4)}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs opacity-70">Card Holder</p>
                      <p className="font-medium">{card.cardholderName}</p>
                    </div>
                    <div>
                      <p className="text-xs opacity-70">Expires</p>
                      <p className="font-medium">{card.expiryDate}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
