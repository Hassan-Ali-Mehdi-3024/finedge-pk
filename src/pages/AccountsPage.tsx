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
  formatCurrency,
  formatDate,
  accountTypeLabels,
} from '@/data/bankingData';
import {
  Wallet,
  Building2,
  PiggyBank,
  TrendingUp,
  Calendar,
  ChevronRight,
  Copy,
  CheckCircle,
  Shield,
} from 'lucide-react';
import { useState } from 'react';

export function AccountsPage() {
  const [showAccountNumber, setShowAccountNumber] = useState<string | null>(
    null
  );

  const copyToClipboard = (accountNumber: string) => {
    navigator.clipboard.writeText(accountNumber);
    setShowAccountNumber(accountNumber);
    setTimeout(() => setShowAccountNumber(null), 2000);
  };

  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <Card className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="text-white/80">Total Balance Across All Accounts</p>
              <p className="text-3xl font-bold mt-1">
                {formatCurrency(totalBalance)}
              </p>
              <p className="text-sm text-white/70 mt-2">
                {accounts.length} Active Accounts
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm">
                View Statement
              </Button>
              <Button variant="outline" size="sm" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Download PDF
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Cards */}
      <div className="grid gap-6">
        {accounts.map((account) => (
          <Card key={account.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row">
                {/* Account Info */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        {account.accountType === 'savings' ? (
                          <PiggyBank className="w-6 h-6 text-primary" />
                        ) : account.accountType === 'current' ? (
                          <Building2 className="w-6 h-6 text-primary" />
                        ) : (
                          <TrendingUp className="w-6 h-6 text-primary" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">
                          {accountTypeLabels[account.accountType]}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {account.branch}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        account.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {account.status === 'active' ? 'Active' : 'Blocked'}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Account Number
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <p className="font-mono font-medium">
                          {account.accountNumber}
                        </p>
                        <button
                          onClick={() =>
                            copyToClipboard(account.accountNumber)
                          }
                          className="text-muted-foreground hover:text-primary"
                        >
                          {showAccountNumber === account.accountNumber ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Balance</p>
                      <p className="font-bold text-lg mt-1">
                        {formatCurrency(account.balance)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Opened Date
                      </p>
                      <p className="font-medium mt-1">
                        {formatDate(account.openedDate)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Last Transaction
                      </p>
                      <p className="font-medium mt-1">
                        {formatDate(account.lastTransactionDate)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="lg:w-48 bg-muted/30 p-6 lg:flex lg:flex-col lg:justify-center gap-2 border-t lg:border-t-0 lg:border-l">
                  <Button variant="outline" size="sm" className="w-full justify-between">
                    View Details
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-between">
                    Transfer
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-between">
                    Statement
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Open New Account */}
      <Card className="border-dashed">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Wallet className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Open a New Account</h3>
                <p className="text-sm text-muted-foreground">
                  Choose from our range of accounts tailored to your needs
                </p>
              </div>
            </div>
            <Button>Apply Now</Button>
          </div>
        </CardContent>
      </Card>

      {/* Account Features */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="font-semibold">High Interest Rates</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Earn up to 14% interest on your savings and fixed deposits
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <h4 className="font-semibold">Easy Access</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              24/7 online banking with instant transfers and payments
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="font-semibold">Secure Banking</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Advanced security features to protect your funds
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
