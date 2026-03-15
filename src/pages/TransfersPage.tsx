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
  accounts,
  transferRecipients,
  formatCurrency,
  formatDate,
} from '@/data/bankingData';
import {
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Star,
  Building2,
  Phone,
  Send,
  Clock,
  CheckCircle,
} from 'lucide-react';

type TransferType = 'internal' | 'other-bank' | 'mobile';

export function TransfersPage() {
  const [transferType, setTransferType] = useState<TransferType>('internal');
  const [selectedAccount, setSelectedAccount] = useState(accounts[0].id);
  const [amount, setAmount] = useState('');
  const [recipient, setRecipient] = useState('');
  const [note, setNote] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedAccountData = accounts.find((acc) => acc.id === selectedAccount);

  const handleTransfer = () => {
    setIsProcessing(true);
    // Simulate transfer
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setAmount('');
      setRecipient('');
      setNote('');
    }, 2000);
  };

  const favorites = transferRecipients.filter((r) => r.isFavorite);

  return (
    <div className="space-y-6">
      {/* Transfer Type Selection */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card
          className={`cursor-pointer transition-all ${
            transferType === 'internal'
              ? 'border-primary bg-primary/5'
              : 'hover:border-primary/50'
          }`}
          onClick={() => setTransferType('internal')}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transferType === 'internal'
                    ? 'bg-primary text-white'
                    : 'bg-muted'
                }`}
              >
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">FineEdge Account</p>
                <p className="text-sm text-muted-foreground">Instant transfer</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer transition-all ${
            transferType === 'other-bank'
              ? 'border-primary bg-primary/5'
              : 'hover:border-primary/50'
          }`}
          onClick={() => setTransferType('other-bank')}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transferType === 'other-bank'
                    ? 'bg-primary text-white'
                    : 'bg-muted'
                }`}
              >
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">Other Bank</p>
                <p className="text-sm text-muted-foreground">1-2 business days</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card
          className={`cursor-pointer transition-all ${
            transferType === 'mobile'
              ? 'border-primary bg-primary/5'
              : 'hover:border-primary/50'
          }`}
          onClick={() => setTransferType('mobile')}
        >
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transferType === 'mobile'
                    ? 'bg-primary text-white'
                    : 'bg-muted'
                }`}
              >
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">Mobile Wallet</p>
                <p className="text-sm text-muted-foreground">EasyPaisa, JazzCash</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Transfer Form */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Send Money</CardTitle>
            <CardDescription>
              Transfer funds to any bank account in Pakistan
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Transfer Successful!
                </h3>
                <p className="text-muted-foreground mb-6">
                  Your transfer has been processed successfully.
                </p>
                <Button onClick={() => setIsSuccess(false)}>
                  Make Another Transfer
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* From Account */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    From Account
                  </label>
                  <div className="space-y-2">
                    {accounts.map((account) => (
                      <div
                        key={account.id}
                        className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${
                          selectedAccount === account.id
                            ? 'border-primary bg-primary/5'
                            : 'hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedAccount(account.id)}
                      >
                        <div className="flex items-center gap-3">
                          <Wallet className="w-5 h-5 text-primary" />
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
                        <p className="font-medium">
                          {formatCurrency(account.balance)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recipient */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Recipient
                  </label>
                  {transferType === 'internal' || transferType === 'other-bank' ? (
                    <div className="space-y-3">
                      <Input
                        placeholder="Enter account number"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                      />
                      {favorites.length > 0 && (
                        <div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Favorites
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {favorites.map((fav) => (
                              <Button
                                key={fav.id}
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                onClick={() => setRecipient(fav.accountNumber)}
                              >
                                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                                {fav.name}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Input
                      placeholder="Enter mobile number"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                    />
                  )}
                </div>

                {/* Amount */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Amount (PKR)
                  </label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg"
                  />
                  {selectedAccountData && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Available: {formatCurrency(selectedAccountData.balance)}
                    </p>
                  )}
                </div>

                {/* Note */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Note (Optional)
                  </label>
                  <Input
                    placeholder="Add a note"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>

                {/* Transfer Button */}
                <Button
                  className="w-full gap-2"
                  size="lg"
                  onClick={handleTransfer}
                  disabled={
                    !amount ||
                    !recipient ||
                    parseFloat(amount) > (selectedAccountData?.balance || 0) ||
                    isProcessing
                  }
                >
                  {isProcessing ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Transfer {amount ? formatCurrency(parseFloat(amount)) : ''}
                    </>
                  )}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Transfers */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transfers</CardTitle>
            <CardDescription>Your transfer history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Ali Khan</p>
                    <p className="text-xs text-muted-foreground">Mar 9, 2026</p>
                  </div>
                </div>
                <p className="font-medium text-red-600">
                  -{formatCurrency(25000)}
                </p>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <ArrowDownRight className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Salary Deposit</p>
                    <p className="text-xs text-muted-foreground">Mar 13, 2026</p>
                  </div>
                </div>
                <p className="font-medium text-green-600">
                  +{formatCurrency(350000)}
                </p>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Family Savings</p>
                    <p className="text-xs text-muted-foreground">Mar 5, 2026</p>
                  </div>
                </div>
                <p className="font-medium text-red-600">
                  -{formatCurrency(50000)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
