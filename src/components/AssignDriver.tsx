import { useState } from 'react';
import { MapPin, User, Star, Truck, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';

export default function AssignDriver() {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);

  const approvedRequests = [
    { id: 'REQ103', user: 'Priya Sharma', address: 'Flat 201, Green Apartments, Mumbai', material: 'Plastic Bottles', weight: '15 kg', time: '2:00 PM - 4:00 PM' },
    { id: 'REQ104', user: 'Amit Patel', address: '15, Sunrise Society, Mumbai', material: 'Cardboard', weight: '25 kg', time: '11:00 AM - 1:00 PM' },
    { id: 'REQ105', user: 'Rajesh Kumar', address: '22/B, Lotus Tower, Mumbai', material: 'Electronics', weight: '8 kg', time: '9:00 AM - 11:00 AM' },
  ];

  const drivers = [
    { id: 'D001', name: 'Rajesh Kumar', rating: 4.8, location: 'Andheri', todayPickups: 2, phone: '+91 98765 00001', avatar: 'RK' },
    { id: 'D002', name: 'Amit Singh', rating: 4.9, location: 'Bandra', todayPickups: 1, phone: '+91 98765 00002', avatar: 'AS' },
    { id: 'D003', name: 'Vijay Sharma', rating: 4.7, location: 'Dadar', todayPickups: 3, phone: '+91 98765 00003', avatar: 'VS' },
    { id: 'D004', name: 'Suresh Patel', rating: 4.6, location: 'Goregaon', todayPickups: 0, phone: '+91 98765 00004', avatar: 'SP' },
  ];

  const handleAssign = (requestId: string, driverId: string) => {
    const driver = drivers.find(d => d.id === driverId);
    toast.success(`Request ${requestId} assigned to ${driver?.name}`);
  };

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl text-[#212529] mb-2">Assign Drivers</h1>
          <p className="text-gray-600">Assign approved requests to available drivers</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Approved Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Approved Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {approvedRequests.map((request) => (
                  <Card 
                    key={request.id} 
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedRequest === request.id ? 'ring-2 ring-[#2D6A4F]' : ''
                    }`}
                    onClick={() => setSelectedRequest(request.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-sm text-gray-600">Request ID</p>
                          <p>{request.id}</p>
                        </div>
                        <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                          Approved
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-400" />
                          <span>{request.user}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-600">{request.address}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-gray-400" />
                          <span>{request.material} - {request.weight}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Drivers */}
          <Card>
            <CardHeader>
              <CardTitle>Available Drivers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {drivers.map((driver) => (
                  <Card key={driver.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#2D6A4F] rounded-full flex items-center justify-center text-white">
                            {driver.avatar}
                          </div>
                          <div>
                            <p>{driver.name}</p>
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span>{driver.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm mb-3">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span>Current: {driver.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-400" />
                          <span>{driver.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Truck className="w-4 h-4 text-gray-400" />
                          <span>Today's Pickups: {driver.todayPickups}</span>
                        </div>
                      </div>

                      {selectedRequest ? (
                        <Button 
                          className="w-full bg-[#2D6A4F] hover:bg-[#2D6A4F]/90"
                          onClick={() => handleAssign(selectedRequest, driver.id)}
                        >
                          Assign to This Driver
                        </Button>
                      ) : (
                        <Select onValueChange={(requestId) => handleAssign(requestId, driver.id)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select request to assign" />
                          </SelectTrigger>
                          <SelectContent>
                            {approvedRequests.map((request) => (
                              <SelectItem key={request.id} value={request.id}>
                                {request.id} - {request.user}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
