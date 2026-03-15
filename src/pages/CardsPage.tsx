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
import { cards, formatCurrency, Card as CardType } from '@/data/bankingData';
import {
  CreditCard,
  Eye,
  EyeOff,
  Copy,
  CheckCircle,
  MoreVertical,
  Shield,
  Zap,
  Globe,
  Smartphone,
  Lock,
  Plus,
} from 'lucide-react';

export function CardsPage() {
  const [showCardNumber, setShowCardNumber] = useState<string | null>(null);
  const [showCVV, setShowCVV] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const toggleCardNumber = (cardId: string) => {
    setShowCardNumber(showCardNumber === cardId ? null : cardId);
  };

  const toggleCVV = (cardId: string) => {
    setShowCVV(showCVV === cardId ? null : cardId);
  };

  const getMaskedNumber = (card: CardType) => {
    const parts = card.cardNumber.split(' ');
    return parts.map((part, i) => (i === parts.length - 1 ? part : '••••')).join(' ');
  };

  const getBrandLogo = (brand: string) => {
    switch (brand) {
      case 'visa':
        return (
          <div className="text-2xl font-bold italic text-white">VISA</div>
        );
      case 'mastercard':
        return (
          <div className="flex gap-1">
            <div className="w-8 h-8 rounded-full bg-red-500" />
            <div className="w-8 h-8 rounded-full bg-yellow-500 -ml-3" />
          </div>
        );
      case 'unionpay':
        return (
          <div className="text-lg font-bold text-white">UnionPay</div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Total Cards</p>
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
                <p className="text-muted-foreground text-sm">Active Cards</p>
                <p className="text-2xl font-bold mt-1 text-green-600">
                  {cards.filter((c) => c.status === 'active').length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground text-sm">Virtual Cards</p>
                <p className="text-2xl font-bold mt-1 text-blue-600">
                  {cards.filter((c) => c.isVirtual).length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Card key={card.id} className="overflow-hidden">
            <CardContent className="p-0">
              {/* Card Visual */}
              <div
                className="relative overflow-hidden rounded-t-xl p-6 text-white"
                style={{ background: card.cardColor }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                <div className="relative">
                  {/* Card Type & Brand */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-sm font-medium opacity-90">
                      {card.isVirtual ? 'Virtual Card' : card.cardType === 'debit' ? 'Debit Card' : 'Credit Card'}
                    </span>
                    {getBrandLogo(card.brand)}
                  </div>

                  {/* Card Number */}
                  <div className="mb-4">
                    <p className="text-lg font-mono tracking-wider">
                      {showCardNumber === card.id
                        ? card.cardNumber
                        : getMaskedNumber(card)}
                    </p>
                  </div>

                  {/* Card Holder & Expiry */}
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

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      card.status === 'active'
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {card.status === 'active' ? 'Active' : 'Blocked'}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6">
                {/* Card Number */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Card Number</p>
                    <p className="font-mono">
                      {showCardNumber === card.id
                        ? card.cardNumber
                        : `•••• •••• •••• ${card.cardNumber.slice(-4)}`}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleCardNumber(card.id)}
                  >
                    {showCardNumber === card.id ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                {/* CVV */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">CVV</p>
                    <p className="font-mono">
                      {showCVV === card.id ? card.cvv : '•••'}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleCVV(card.id)}
                  >
                    {showCVV === card.id ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>

                {/* Daily Limit */}
                <div className="mb-4 p-3 rounded-lg bg-muted">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm text-muted-foreground">Daily Limit</p>
                    <p className="text-sm font-medium">
                      {formatCurrency(card.dailySpent)} / {formatCurrency(card.dailyLimit)}
                    </p>
                  </div>
                  <div className="h-2 bg-muted-foreground/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{
                        width: `${(card.dailySpent / card.dailyLimit) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Lock className="w-4 h-4" />
                    Freeze
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 gap-2">
                    <Globe className="w-4 h-4" />
                    Limits
                  </Button>
                  <Button variant="outline" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Virtual Card Creation */}
      <Card className="border-dashed">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <Smartphone className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Create Virtual Card</h3>
                <p className="text-sm text-muted-foreground">
                  Get a virtual card for secure online shopping
                </p>
              </div>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Virtual Card
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Card Features */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <h4 className="font-semibold">Secure Transactions</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              3D Secure protection for all your online purchases
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Globe className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="font-semibold">Global Acceptance</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Use your card at millions of merchants worldwide
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Zap className="w-5 h-5 text-orange-600" />
              </div>
              <h4 className="font-semibold">Instant Alerts</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              Real-time notifications for every transaction
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
