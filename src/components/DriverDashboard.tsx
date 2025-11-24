import { useNavigate } from 'react-router-dom';
import { Truck, CheckCircle, Wallet, MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import DashboardLayout from './DashboardLayout';
import StatCard from './StatCard';

export default function DriverDashboard() {
  const navigate = useNavigate();

  const todaysPickups = [
    { id: '1', requestId: 'REQ103', user: 'Priya Sharma', address: 'Flat 201, Green Apartments, Mumbai 400001', phone: '+91 98765 43210', time: '2:00 PM - 4:00 PM', material: 'Plastic Bottles', weight: '15 kg', status: 'pending' },
    { id: '2', requestId: 'REQ104', user: 'Amit Patel', address: '15, Sunrise Society, Mumbai 400002', phone: '+91 98765 43211', time: '11:00 AM - 1:00 PM', material: 'Cardboard', weight: '25 kg', status: 'in-progress' },
    { id: '3', requestId: 'REQ105', user: 'Rajesh Kumar', address: '22/B, Lotus Tower, Mumbai 400003', phone: '+91 98765 43212', time: '9:00 AM - 11:00 AM', material: 'Electronics', weight: '8 kg', status: 'pending' },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'in-progress': 'bg-blue-100 text-blue-700 border-blue-200',
      completed: 'bg-green-100 text-green-700 border-green-200',
    };
    return <Badge className={variants[status]}>{status.replace('-', ' ')}</Badge>;
  };

  return (
    <DashboardLayout userRole="driver" userName="Rajesh Kumar">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl text-[#212529] mb-2">Driver Dashboard</h1>
          <p className="text-gray-600">Manage your pickups and track earnings</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Pickups Assigned"
            value="3"
            icon={Truck}
            color="#2D6A4F"
          />
          <StatCard
            title="Completed Today"
            value="0"
            icon={CheckCircle}
            color="#10B981"
          />
          <StatCard
            title="Today's Earnings"
            value="₹0"
            icon={Wallet}
            color="#0077B6"
          />
          <StatCard
            title="Total This Month"
            value="₹5,200"
            icon={Wallet}
            trend={{ value: 18.5, isPositive: true }}
            color="#2D6A4F"
          />
        </div>

        {/* Today's Pickups */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Pickups</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaysPickups.map((pickup) => (
                <Card key={pickup.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Request ID</p>
                        <p className="text-lg">{pickup.requestId}</p>
                      </div>
                      {getStatusBadge(pickup.status)}
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-gray-600">Address</p>
                            <p>{pickup.address}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <div>
                            <p className="text-gray-600">Contact</p>
                            <p>{pickup.user} - {pickup.phone}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div>
                          <p className="text-gray-600">Time Slot</p>
                          <p>{pickup.time}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Material</p>
                          <p>{pickup.material} ({pickup.weight})</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" className="flex-1" asChild>
                        <a href={`https://maps.google.com/?q=${pickup.address}`} target="_blank" rel="noopener noreferrer">
                          <MapPin className="w-4 h-4 mr-2" />
                          Get Directions
                        </a>
                      </Button>
                      <Button variant="outline" className="flex-1" asChild>
                        <a href={`tel:${pickup.phone}`}>
                          <Phone className="w-4 h-4 mr-2" />
                          Call
                        </a>
                      </Button>
                      {pickup.status === 'pending' ? (
                        <Button className="flex-1 bg-[#0077B6] hover:bg-[#0077B6]/90">
                          Start Pickup
                        </Button>
                      ) : (
                        <Button 
                          className="flex-1 bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                          onClick={() => navigate(`/driver/complete-pickup/${pickup.id}`)}
                        >
                          Complete Pickup
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
