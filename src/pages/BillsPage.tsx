import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  billPayments,
  accounts,
  formatCurrency,
  formatDate,
} from '@/data/bankingData';
import {
  Receipt,
  Zap,
  Phone,
  Building2,
  Heart,
  Clock,
  CheckCircle,
  AlertCircle,
  ChevronRight,
  CreditCard,
} from 'lucide-react';

export function BillsPage() {
  const [selectedBill, setSelectedBill] = useState<string | null>(null);
  const [selectedAccount, setSelectedAccount] = useState(accounts[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const pendingBills = billPayments.filter((bill) => bill.status === 'pending');
  const paidBills = billPayments.filter((bill) => bill.status === 'paid');

  const getBillerIcon = (type: string) => {
    switch (type) {
      case 'utility':
        return <Zap className="w-5 h-5" />;
      case 'telecom':
        return <Phone className="w-5 h-5" />;
      case 'insurance':
        return <Heart className="w-5 h-5" />;
      case 'government':
        return <Building2 className="w-5 h-5" />;
      default:
        return <Receipt className="w-5 h-5" />;
    }
  };

  const handlePayBill = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-orange-50 border-orange-200 dark:bg-orange-950/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-700 dark:text-orange-400 text-sm">Pending Bills</p>
                <p className="text-2xl font-bold mt-1 text-orange-700 dark:text-orange-400">
                  {pendingBills.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <Clock className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200 dark:bg-green-950/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-700 dark:text-green-400 text-sm">Paid This Month</p>
                <p className="text-2xl font-bold mt-1 text-green-700 dark:text-green-400">
                  {paidBills.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Due</p>
                <p className="text-2xl font-bold mt-1">
                  {formatCurrency(
                    pendingBills.reduce((sum, bill) => sum + bill.amount, 0)
                  )}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Receipt className="w-6 h-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Pending Bills */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Pending Bills</CardTitle>
            <CardDescription>Pay your bills before the due date</CardDescription>
          </CardHeader>
          <CardContent>
            {pendingBills.length > 0 ? (
              <div className="space-y-4">
                {pendingBills.map((bill) => (
                  <div
                    key={bill.id}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-all cursor-pointer ${
                      selectedBill === bill.id
                        ? 'border-primary bg-primary/5'
                        : 'hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedBill(bill.id)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600">
                        {getBillerIcon(bill.billerType)}
                      </div>
                      <div>
                        <p className="font-medium">{bill.billerName}</p>
                        <p className="text-sm text-muted-foreground">
                          Due: {formatDate(bill.dueDate)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-bold">{formatCurrency(bill.amount)}</p>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <p className="font-medium">All Bills Paid!</p>
                <p className="text-sm text-muted-foreground">
                  You have no pending bills
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Form */}
        <Card>
          <CardHeader>
            <CardTitle>Pay Bill</CardTitle>
            <CardDescription>Complete your payment</CardDescription>
          </CardHeader>
          <CardContent>
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Payment Successful!</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Your bill has been paid successfully.
                </p>
                <Button onClick={() => setIsSuccess(false)}>Pay Another Bill</Button>
              </div>
            ) : selectedBill ? (
              <div className="space-y-6">
                {/* Bill Details */}
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Biller</span>
                    <span className="font-medium">
                      {billPayments.find((b) => b.id === selectedBill)?.billerName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Amount</span>
                    <span className="font-bold text-lg">
                      {formatCurrency(
                        billPayments.find((b) => b.id === selectedBill)?.amount || 0
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Due Date</span>
                    <span className="font-medium">
                      {formatDate(
                        billPayments.find((b) => b.id === selectedBill)?.dueDate || ''
                      )}
                    </span>
                  </div>
                </div>

                {/* From Account */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Pay From
                  </label>
                  <div className="space-y-2">
                    {accounts.map((account) => (
                      <div
                        key={account.id}
                        className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${
                          selectedAccount === account.id
                            ? 'border-primary bg-primary/5'
                            : 'hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedAccount(account.id)}
                      >
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-primary" />
                          <span className="font-medium">
                            {account.accountType === 'savings'
                              ? 'Savings'
                              : account.accountType === 'current'
                              ? 'Current'
                              : 'Fixed Deposit'}
                          </span>
                        </div>
                        <span className="text-sm">
                          {formatCurrency(account.balance)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pay Button */}
                <Button
                  className="w-full"
                  onClick={handlePayBill}
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processing...' : 'Pay Now'}
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <Receipt className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="font-medium">Select a Bill</p>
                <p className="text-sm text-muted-foreground">
                  Click on a bill to pay it
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Billers */}
      <Card>
        <CardHeader>
          <CardTitle>Popular Billers</CardTitle>
          <CardDescription>Quick pay your frequently used services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { name: 'LESCO', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
              { name: 'SSGC', icon: Zap, color: 'bg-orange-100 text-orange-600' },
              { name: 'PTCL', icon: Phone, color: 'bg-blue-100 text-blue-600' },
              { name: 'Jazz', icon: Phone, color: 'bg-red-100 text-red-600' },
              { name: 'EFU Life', icon: Heart, color: 'bg-green-100 text-green-600' },
              { name: 'State Life', icon: Heart, color: 'bg-purple-100 text-purple-600' },
              { name: 'NADRA', icon: Building2, color: 'bg-gray-100 text-gray-600' },
              { name: 'FBR', icon: Building2, color: 'bg-emerald-100 text-emerald-600' },
            ].map((biller) => (
              <Button
                key={biller.name}
                variant="outline"
                className="h-20 flex flex-col gap-2"
              >
                <div className={`w-10 h-10 rounded-full ${biller.color} flex items-center justify-center`}>
                  <biller.icon className="w-5 h-5" />
                </div>
                <span className="text-sm">{biller.name}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
