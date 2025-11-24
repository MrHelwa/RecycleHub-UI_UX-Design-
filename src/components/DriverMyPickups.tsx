import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, MapPin, Phone, Search, Filter, Calendar, Package, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import DashboardLayout from './DashboardLayout';

type PickupStatus = 'all' | 'pending' | 'in-progress' | 'completed' | 'cancelled';

export default function DriverMyPickups() {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<PickupStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  // Mock pickups data
  const allPickups = [
    { 
      id: '1', 
      requestId: 'REQ103', 
      user: 'Priya Sharma', 
      address: 'Flat 201, Green Apartments, Mumbai 400001', 
      phone: '+91 98765 43210', 
      date: '2025-11-05',
      time: '2:00 PM - 4:00 PM', 
      material: 'Plastic Bottles', 
      weight: '15 kg', 
      estimatedEarnings: '₹375',
      status: 'pending' 
    },
    { 
      id: '2', 
      requestId: 'REQ104', 
      user: 'Amit Patel', 
      address: '15, Sunrise Society, Mumbai 400002', 
      phone: '+91 98765 43211', 
      date: '2025-11-05',
      time: '11:00 AM - 1:00 PM', 
      material: 'Cardboard', 
      weight: '25 kg', 
      estimatedEarnings: '₹375',
      status: 'in-progress' 
    },
    { 
      id: '3', 
      requestId: 'REQ105', 
      user: 'Rajesh Kumar', 
      address: '22/B, Lotus Tower, Mumbai 400003', 
      phone: '+91 98765 43212', 
      date: '2025-11-05',
      time: '9:00 AM - 11:00 AM', 
      material: 'Electronics', 
      weight: '8 kg', 
      estimatedEarnings: '₹280',
      status: 'pending' 
    },
    { 
      id: '4', 
      requestId: 'REQ099', 
      user: 'Sneha Desai', 
      address: '78, Pearl Heights, Mumbai 400004', 
      phone: '+91 98765 43213', 
      date: '2025-11-04',
      time: '3:00 PM - 5:00 PM', 
      material: 'Metals', 
      weight: '12 kg', 
      estimatedEarnings: '₹480',
      status: 'completed' 
    },
    { 
      id: '5', 
      requestId: 'REQ098', 
      user: 'Vikram Singh', 
      address: '45/C, Emerald Plaza, Mumbai 400005', 
      phone: '+91 98765 43214', 
      date: '2025-11-04',
      time: '10:00 AM - 12:00 PM', 
      material: 'Paper', 
      weight: '30 kg', 
      estimatedEarnings: '₹300',
      status: 'completed' 
    },
    { 
      id: '6', 
      requestId: 'REQ095', 
      user: 'Meera Nair', 
      address: '12, Silver Oak, Mumbai 400006', 
      phone: '+91 98765 43215', 
      date: '2025-11-03',
      time: '1:00 PM - 3:00 PM', 
      material: 'Plastic Bottles', 
      weight: '18 kg', 
      estimatedEarnings: '₹450',
      status: 'completed' 
    },
    { 
      id: '7', 
      requestId: 'REQ092', 
      user: 'Arjun Mehta', 
      address: '88, Golden Gate, Mumbai 400007', 
      phone: '+91 98765 43216', 
      date: '2025-11-02',
      time: '11:00 AM - 1:00 PM', 
      material: 'Glass', 
      weight: '10 kg', 
      estimatedEarnings: '₹150',
      status: 'cancelled' 
    },
  ];

  // Filter pickups
  const filteredPickups = allPickups.filter(pickup => {
    const matchesStatus = statusFilter === 'all' || pickup.status === statusFilter;
    const matchesSearch = pickup.requestId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pickup.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pickup.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    let matchesDate = true;
    if (dateFilter === 'today') {
      matchesDate = pickup.date === '2025-11-05';
    } else if (dateFilter === 'yesterday') {
      matchesDate = pickup.date === '2025-11-04';
    } else if (dateFilter === 'week') {
      const pickupDate = new Date(pickup.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      matchesDate = pickupDate >= weekAgo;
    }

    return matchesStatus && matchesSearch && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'in-progress': 'bg-blue-100 text-blue-700 border-blue-200',
      completed: 'bg-green-100 text-green-700 border-green-200',
      cancelled: 'bg-red-100 text-red-700 border-red-200',
    };
    return <Badge className={variants[status]}>{status.replace('-', ' ')}</Badge>;
  };

  const statusCounts = {
    all: allPickups.length,
    pending: allPickups.filter(p => p.status === 'pending').length,
    'in-progress': allPickups.filter(p => p.status === 'in-progress').length,
    completed: allPickups.filter(p => p.status === 'completed').length,
    cancelled: allPickups.filter(p => p.status === 'cancelled').length,
  };

  return (
    <DashboardLayout userRole="driver" userName="Rajesh Kumar">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl text-[#212529] mb-2">My Pickups</h1>
          <p className="text-gray-600">View and manage all your pickup assignments</p>
        </div>

        {/* Status Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          <Card 
            className={`cursor-pointer transition-all ${statusFilter === 'all' ? 'ring-2 ring-[#2D6A4F] bg-[#2D6A4F]/5' : 'hover:shadow-md'}`}
            onClick={() => setStatusFilter('all')}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl mb-1">{statusCounts.all}</p>
              <p className="text-sm text-gray-600">All Pickups</p>
            </CardContent>
          </Card>
          
          <Card 
            className={`cursor-pointer transition-all ${statusFilter === 'pending' ? 'ring-2 ring-yellow-500 bg-yellow-50' : 'hover:shadow-md'}`}
            onClick={() => setStatusFilter('pending')}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl mb-1 text-yellow-700">{statusCounts.pending}</p>
              <p className="text-sm text-gray-600">Pending</p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all ${statusFilter === 'in-progress' ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:shadow-md'}`}
            onClick={() => setStatusFilter('in-progress')}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl mb-1 text-blue-700">{statusCounts['in-progress']}</p>
              <p className="text-sm text-gray-600">In Progress</p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all ${statusFilter === 'completed' ? 'ring-2 ring-green-500 bg-green-50' : 'hover:shadow-md'}`}
            onClick={() => setStatusFilter('completed')}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl mb-1 text-green-700">{statusCounts.completed}</p>
              <p className="text-sm text-gray-600">Completed</p>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all ${statusFilter === 'cancelled' ? 'ring-2 ring-red-500 bg-red-50' : 'hover:shadow-md'}`}
            onClick={() => setStatusFilter('cancelled')}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl mb-1 text-red-700">{statusCounts.cancelled}</p>
              <p className="text-sm text-gray-600">Cancelled</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by ID, name, or address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger>
                  <Calendar className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="week">Last 7 Days</SelectItem>
                </SelectContent>
              </Select>

              <Button variant="outline" className="w-full">
                <Filter className="w-4 h-4 mr-2" />
                More Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Pickups List */}
        <div className="space-y-4">
          {filteredPickups.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Truck className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <p className="text-xl text-gray-600 mb-2">No pickups found</p>
                <p className="text-gray-500">Try adjusting your filters</p>
              </CardContent>
            </Card>
          ) : (
            filteredPickups.map((pickup) => (
              <Card key={pickup.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Left Section - Request Info */}
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#2D6A4F]/10 rounded-lg flex items-center justify-center">
                            <Package className="w-6 h-6 text-[#2D6A4F]" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Request ID</p>
                            <p className="text-lg">{pickup.requestId}</p>
                          </div>
                        </div>
                        {getStatusBadge(pickup.status)}
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-600">Address</p>
                            <p>{pickup.address}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Phone className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-600">Contact</p>
                            <p>{pickup.user}</p>
                            <p className="text-gray-500">{pickup.phone}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Clock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-600">Time Slot</p>
                            <p>{new Date(pickup.date).toLocaleDateString()}</p>
                            <p className="text-gray-500">{pickup.time}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-2">
                          <Package className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-600">Material</p>
                            <p>{pickup.material}</p>
                            <p className="text-gray-500">{pickup.weight}</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-[#F8F9FA] rounded-lg inline-block">
                        <p className="text-sm text-gray-600">Estimated Earnings</p>
                        <p className="text-xl text-[#2D6A4F]">{pickup.estimatedEarnings}</p>
                      </div>
                    </div>

                    {/* Right Section - Actions */}
                    <div className="flex lg:flex-col gap-2 lg:min-w-[180px]">
                      {pickup.status === 'pending' && (
                        <>
                          <Button variant="outline" className="flex-1" asChild>
                            <a href={`https://maps.google.com/?q=${pickup.address}`} target="_blank" rel="noopener noreferrer">
                              <MapPin className="w-4 h-4 mr-2" />
                              Directions
                            </a>
                          </Button>
                          <Button variant="outline" className="flex-1" asChild>
                            <a href={`tel:${pickup.phone}`}>
                              <Phone className="w-4 h-4 mr-2" />
                              Call
                            </a>
                          </Button>
                          <Button className="flex-1 bg-[#0077B6] hover:bg-[#0077B6]/90">
                            Start Pickup
                          </Button>
                        </>
                      )}

                      {pickup.status === 'in-progress' && (
                        <>
                          <Button variant="outline" className="flex-1" asChild>
                            <a href={`https://maps.google.com/?q=${pickup.address}`} target="_blank" rel="noopener noreferrer">
                              <MapPin className="w-4 h-4 mr-2" />
                              Directions
                            </a>
                          </Button>
                          <Button variant="outline" className="flex-1" asChild>
                            <a href={`tel:${pickup.phone}`}>
                              <Phone className="w-4 h-4 mr-2" />
                              Call
                            </a>
                          </Button>
                          <Button 
                            className="flex-1 bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                            onClick={() => navigate(`/driver/complete-pickup/${pickup.id}`)}
                          >
                            Complete
                          </Button>
                        </>
                      )}

                      {pickup.status === 'completed' && (
                        <div className="flex-1 p-3 bg-green-50 rounded-lg text-center">
                          <p className="text-sm text-green-700">Pickup Completed</p>
                          <p className="text-xs text-green-600 mt-1">
                            {new Date(pickup.date).toLocaleDateString()}
                          </p>
                        </div>
                      )}

                      {pickup.status === 'cancelled' && (
                        <div className="flex-1 p-3 bg-red-50 rounded-lg text-center">
                          <p className="text-sm text-red-700">Cancelled</p>
                          <p className="text-xs text-red-600 mt-1">
                            Contact support
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Results Summary */}
        {filteredPickups.length > 0 && (
          <div className="text-center text-gray-600">
            Showing {filteredPickups.length} of {allPickups.length} pickups
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
