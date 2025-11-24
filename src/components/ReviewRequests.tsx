import { useState } from 'react';
import { Check, X, Edit, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Checkbox } from './ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function ReviewRequests() {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [editWeightDialogOpen, setEditWeightDialogOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [selectedRequests, setSelectedRequests] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState('pending');

  const requests = [
    {
      id: 'REQ101',
      user: { name: 'Priya Sharma', phone: '+91 98765 43210', address: 'Flat 201, Green Apartments, Mumbai 400001' },
      material: 'Plastic Bottles',
      estimatedWeight: '15 kg',
      pickupSchedule: { date: '2025-11-03', time: '2:00 PM - 4:00 PM' },
      status: 'pending',
      photos: [
        'https://images.unsplash.com/photo-1557344252-4d5c9909579c?w=300',
        'https://images.unsplash.com/photo-1557344252-4d5c9909579c?w=300'
      ],
    },
    {
      id: 'REQ102',
      user: { name: 'Amit Patel', phone: '+91 98765 43211', address: '15, Sunrise Society, Mumbai 400002' },
      material: 'Cardboard',
      estimatedWeight: '25 kg',
      pickupSchedule: { date: '2025-11-03', time: '11:00 AM - 1:00 PM' },
      status: 'pending',
      photos: ['https://images.unsplash.com/photo-1719600804011-3bff3909b183?w=300'],
    },
    {
      id: 'REQ103',
      user: { name: 'Rajesh Kumar', phone: '+91 98765 43212', address: '22/B, Lotus Tower, Mumbai 400003' },
      material: 'Electronics',
      estimatedWeight: '8 kg',
      pickupSchedule: { date: '2025-11-04', time: '9:00 AM - 11:00 AM' },
      status: 'pending',
      photos: ['https://images.unsplash.com/photo-1612965110667-4175024b0dcc?w=300'],
    },
  ];

  const handleApprove = (requestId: string) => {
    toast.success(`Request ${requestId} approved`);
    // In real app, this would call an API
  };

  const handleReject = () => {
    if (selectedRequest) {
      toast.error(`Request ${selectedRequest.id} rejected`);
      setRejectDialogOpen(false);
    }
  };

  const handleBulkApprove = () => {
    if (selectedRequests.length > 0) {
      toast.success(`${selectedRequests.length} requests approved`);
      setSelectedRequests([]);
    }
  };

  const toggleRowExpansion = (id: string) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const toggleRequestSelection = (id: string) => {
    setSelectedRequests(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Review Requests</h1>
            <p className="text-gray-600">Approve or reject pickup requests from users</p>
          </div>
          {selectedRequests.length > 0 && (
            <Button className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90" onClick={handleBulkApprove}>
              <Check className="w-4 h-4 mr-2" />
              Approve Selected ({selectedRequests.length})
            </Button>
          )}
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Requests Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={selectedRequests.length === requests.length}
                      onCheckedChange={(checked) => {
                        setSelectedRequests(checked ? requests.map(r => r.id) : []);
                      }}
                    />
                  </TableHead>
                  <TableHead>Request ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Material</TableHead>
                  <TableHead>Weight</TableHead>
                  <TableHead>Pickup Date</TableHead>
                  <TableHead>Actions</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {requests.map((request) => (
                  <>
                    <TableRow key={request.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedRequests.includes(request.id)}
                          onCheckedChange={() => toggleRequestSelection(request.id)}
                        />
                      </TableCell>
                      <TableCell>{request.id}</TableCell>
                      <TableCell>{request.user.name}</TableCell>
                      <TableCell>{request.material}</TableCell>
                      <TableCell>{request.estimatedWeight}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div>{new Date(request.pickupSchedule.date).toLocaleDateString()}</div>
                          <div className="text-gray-500">{request.pickupSchedule.time}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => handleApprove(request.id)}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => {
                              setSelectedRequest(request);
                              setRejectDialogOpen(true);
                            }}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedRequest(request);
                              setEditWeightDialogOpen(true);
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleRowExpansion(request.id)}
                        >
                          {expandedRow === request.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </Button>
                      </TableCell>
                    </TableRow>
                    {expandedRow === request.id && (
                      <TableRow>
                        <TableCell colSpan={8} className="bg-[#F8F9FA]">
                          <div className="p-6 space-y-4">
                            <div className="grid md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="mb-3">User Details</h4>
                                <div className="space-y-2 text-sm">
                                  <div>
                                    <span className="text-gray-600">Name:</span> {request.user.name}
                                  </div>
                                  <div>
                                    <span className="text-gray-600">Phone:</span> {request.user.phone}
                                  </div>
                                  <div>
                                    <span className="text-gray-600">Address:</span> {request.user.address}
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h4 className="mb-3">Pickup Schedule</h4>
                                <div className="space-y-2 text-sm">
                                  <div>
                                    <span className="text-gray-600">Date:</span> {new Date(request.pickupSchedule.date).toLocaleDateString()}
                                  </div>
                                  <div>
                                    <span className="text-gray-600">Time Slot:</span> {request.pickupSchedule.time}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <h4 className="mb-3">Material Photos</h4>
                              <div className="flex gap-2">
                                {request.photos.map((photo, index) => (
                                  <ImageWithFallback
                                    key={index}
                                    src={photo}
                                    alt={`Material ${index + 1}`}
                                    className="w-32 h-32 object-cover rounded cursor-pointer hover:scale-105 transition-transform"
                                  />
                                ))}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Reject Dialog */}
        <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Reject Request</DialogTitle>
              <DialogDescription>
                Please provide a reason for rejecting this request
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Reason for Rejection</Label>
                <Textarea placeholder="Enter reason..." className="mt-2" rows={4} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleReject}>
                Reject Request
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Edit Weight Dialog */}
        <Dialog open={editWeightDialogOpen} onOpenChange={setEditWeightDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Weight</DialogTitle>
              <DialogDescription>
                Adjust the estimated weight for this request
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Weight (kg)</Label>
                <Input
                  type="number"
                  defaultValue={selectedRequest?.estimatedWeight.replace(' kg', '')}
                  className="mt-2"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditWeightDialogOpen(false)}>
                Cancel
              </Button>
              <Button className="bg-[#2D6A4F]" onClick={() => {
                toast.success('Weight updated');
                setEditWeightDialogOpen(false);
              }}>
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
