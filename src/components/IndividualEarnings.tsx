import { Download, TrendingUp, Calendar } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';
import { Wallet } from 'lucide-react';

export default function IndividualEarnings() {
  const earningsHistory = [
    { date: '2025-11-02', requestId: 'REQ008', material: 'Plastic Bottles', weight: '18 kg', amount: '₹450' },
    { date: '2025-10-28', requestId: 'REQ001', material: 'Plastic Bottles', weight: '15 kg', amount: '₹375' },
    { date: '2025-10-25', requestId: 'REQ002', material: 'Cardboard', weight: '25 kg', amount: '₹375' },
    { date: '2025-10-23', requestId: 'REQ003', material: 'Electronics', weight: '8 kg', amount: '₹280' },
    { date: '2025-10-20', requestId: 'REQ004', material: 'Metals', weight: '12 kg', amount: '₹480' },
    { date: '2025-10-15', requestId: 'REQ005', material: 'Paper', weight: '20 kg', amount: '₹360' },
    { date: '2025-10-10', requestId: 'REQ006', material: 'Glass Bottles', weight: '15 kg', amount: '₹225' },
    { date: '2025-10-05', requestId: 'REQ007', material: 'Mixed Plastics', weight: '22 kg', amount: '₹550' },
  ];

  return (
    <DashboardLayout userRole="individual" userName="Priya Sharma">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Earnings</h1>
            <p className="text-gray-600">Track your recycling earnings and payment history</p>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Statement
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="This Week"
            value="₹1,125"
            icon={Wallet}
            trend={{ value: 22.5, isPositive: true }}
            color="#2D6A4F"
          />
          <StatCard
            title="This Month"
            value="₹1,540"
            icon={Calendar}
            trend={{ value: 28.3, isPositive: true }}
            color="#0077B6"
          />
          <StatCard
            title="Last Month"
            value="₹1,200"
            icon={TrendingUp}
            color="#10B981"
          />
          <StatCard
            title="Total Earnings"
            value="₹6,195"
            icon={Wallet}
            color="#FFA500"
          />
        </div>

        {/* Payment Summary */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-gradient-to-br from-[#2D6A4F] to-[#1e4d37] text-white">
            <CardContent className="p-6">
              <p className="text-sm opacity-90 mb-2">Pending Payment</p>
              <p className="text-3xl mb-4">₹825</p>
              <p className="text-xs opacity-75">From 2 completed pickups</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#0077B6] to-[#005a8c] text-white">
            <CardContent className="p-6">
              <p className="text-sm opacity-90 mb-2">Processing</p>
              <p className="text-3xl mb-4">₹375</p>
              <p className="text-xs opacity-75">Expected in 2-3 days</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#10B981] to-[#059669] text-white">
            <CardContent className="p-6">
              <p className="text-sm opacity-90 mb-2">Paid Out</p>
              <p className="text-3xl mb-4">₹4,995</p>
              <p className="text-xs opacity-75">All time total</p>
            </CardContent>
          </Card>
        </div>

        {/* Earnings History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Request ID</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {earningsHistory.map((earning, index) => (
                  <TableRow key={index}>
                    <TableCell>{new Date(earning.date).toLocaleDateString()}</TableCell>
                    <TableCell>{earning.requestId}</TableCell>
                    <TableCell>{earning.material}</TableCell>
                    <TableCell>{earning.weight}</TableCell>
                    <TableCell className="text-right text-[#2D6A4F]">{earning.amount}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Payment Info Card */}
        <Card className="border-[#2D6A4F]">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#2D6A4F]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Wallet className="w-6 h-6 text-[#2D6A4F]" />
              </div>
              <div className="flex-1">
                <h3 className="mb-2">Payment Information</h3>
                <p className="text-sm text-gray-600 mb-3">
                  Payments are processed weekly and directly deposited to your registered bank account. 
                  Pending payments from completed pickups will be included in the next payment cycle.
                </p>
                <Button variant="outline" size="sm" className="border-[#2D6A4F] text-[#2D6A4F]">
                  Update Payment Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
