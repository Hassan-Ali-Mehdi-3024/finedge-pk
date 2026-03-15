import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { bankingProducts, formatCurrency } from '@/data/bankingData';
import {
  PiggyBank,
  Briefcase,
  CreditCard,
  Banknote,
  TrendingUp,
  Heart,
  Landmark,
  Wallet,
  ArrowRight,
  Check,
  Star,
  Shield,
} from 'lucide-react';

export function ProductsPage() {
  const getProductIcon = (icon: string) => {
    switch (icon) {
      case 'piggy-bank':
        return <PiggyBank className="w-6 h-6" />;
      case 'briefcase':
        return <Briefcase className="w-6 h-6" />;
      case 'credit-card':
        return <CreditCard className="w-6 h-6" />;
      case 'banknote':
        return <Banknote className="w-6 h-6" />;
      case 'trending-up':
        return <TrendingUp className="w-6 h-6" />;
      case 'heart':
        return <Heart className="w-6 h-6" />;
      case 'landmark':
        return <Landmark className="w-6 h-6" />;
      case 'wallet':
        return <Wallet className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'account':
        return 'bg-blue-100 text-blue-600';
      case 'card':
        return 'bg-purple-100 text-purple-600';
      case 'loan':
        return 'bg-green-100 text-green-600';
      case 'investment':
        return 'bg-orange-100 text-orange-600';
      case 'insurance':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="bg-gradient-to-r from-primary to-primary/80 text-white">
        <CardContent className="p-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold mb-4">
              Financial Solutions for Every Need
            </h2>
            <p className="text-white/80 mb-6">
              Discover our range of banking products designed to help you achieve
              your financial goals. From savings accounts to investments, we have
              everything you need.
            </p>
            <div className="flex gap-4">
              <Button variant="secondary">Explore Products</Button>
              <Button
                variant="outline"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Our Products</h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {bankingProducts.map((product) => (
            <Card
              key={product.id}
              className="hover:shadow-lg transition-shadow cursor-pointer"
            >
              <CardContent className="p-6">
                <div
                  className={`w-12 h-12 rounded-lg ${getIconColor(
                    product.type
                  )} flex items-center justify-center mb-4`}
                >
                  {getProductIcon(product.icon)}
                </div>
                <h4 className="font-semibold text-lg mb-2">{product.name}</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  {product.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-4">
                  {product.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Pricing */}
                {(product.interestRate || product.annualFee || product.minAmount) && (
                  <div className="p-3 rounded-lg bg-muted mb-4">
                    {product.interestRate && (
                      <p className="text-sm">
                        <span className="font-semibold">{product.interestRate}%</span>
                        <span className="text-muted-foreground"> Annual Interest</span>
                      </p>
                    )}
                    {product.annualFee && (
                      <p className="text-sm">
                        <span className="font-semibold">
                          {formatCurrency(product.annualFee)}
                        </span>
                        <span className="text-muted-foreground"> Annual Fee</span>
                      </p>
                    )}
                    {product.minAmount && !product.interestRate && !product.annualFee && (
                      <p className="text-sm">
                        <span className="font-semibold">
                          From {formatCurrency(product.minAmount)}
                        </span>
                      </p>
                    )}
                  </div>
                )}

                <Button className="w-full gap-2">
                  Apply Now <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Special Offers */}
      <Card className="border-primary/50 bg-primary/5">
        <CardHeader>
          <CardTitle>Special Offers</CardTitle>
          <CardDescription>Limited-time offers for our customers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="p-4 rounded-lg bg-white dark:bg-gray-900 border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold">Free Platinum Card</h4>
                  <p className="text-sm text-muted-foreground">
                    First year annual fee waived
                  </p>
                </div>
                <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                  Limited Time
                </span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Learn More
              </Button>
            </div>

            <div className="p-4 rounded-lg bg-white dark:bg-gray-900 border">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold">14% Fixed Deposit</h4>
                  <p className="text-sm text-muted-foreground">
                    1-year tenure special rate
                  </p>
                </div>
                <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">
                  Hot Offer
                </span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Learn More
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Benefits */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Why Choose FineEdge?</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <h4 className="font-semibold">Competitive Rates</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Enjoy industry-leading interest rates on your savings and investments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-green-600" />
                </div>
                <h4 className="font-semibold">Secure Banking</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Your money is protected with advanced security features
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-purple-600" />
                </div>
                <h4 className="font-semibold">Easy Access</h4>
              </div>
              <p className="text-sm text-muted-foreground">
                Bank anytime, anywhere with our 24/7 digital banking services
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
