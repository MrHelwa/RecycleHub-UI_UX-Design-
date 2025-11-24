import { useState } from 'react';
import { Plus, Download, AlertTriangle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';

export default function Inventory() {
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const inventory = [
    { id: 'INV001', material: 'Plastic Bottles', quantity: 450, status: 'available', dateProcessed: '2025-10-28', lowStock: false },
    { id: 'INV002', material: 'Cardboard', quantity: 680, status: 'available', dateProcessed: '2025-10-27', lowStock: false },
    { id: 'INV003', material: 'Metals', quantity: 45, status: 'available', dateProcessed: '2025-10-25', lowStock: true },
    { id: 'INV004', material: 'Electronics', quantity: 180, status: 'reserved', dateProcessed: '2025-10-24', lowStock: false },
    { id: 'INV005', material: 'Plastic Bottles', quantity: 200, status: 'sold', dateProcessed: '2025-10-20', lowStock: false },
  ];

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      available: 'bg-green-100 text-green-700 border-green-200',
      reserved: 'bg-blue-100 text-blue-700 border-blue-200',
      sold: 'bg-gray-100 text-gray-700 border-gray-200',
    };
    return <Badge className={variants[status]}>{status}</Badge>;
  };

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Inventory Management</h1>
            <p className="text-gray-600">Track and manage processed recyclable materials</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export to Excel
            </Button>
            <Button className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90" onClick={() => setAddDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add to Inventory
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="available">Available</TabsTrigger>
            <TabsTrigger value="reserved">Reserved</TabsTrigger>
            <TabsTrigger value="sold">Sold</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Inventory ID</TableHead>
                      <TableHead>Material</TableHead>
                      <TableHead>Quantity (kg)</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date Processed</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {inventory.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {item.material}
                            {item.lowStock && (
                              <AlertTriangle className="w-4 h-4 text-orange-500" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>{item.quantity} kg</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell>{new Date(item.dateProcessed).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">Edit</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Add to Inventory Dialog */}
        <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add to Inventory</DialogTitle>
              <DialogDescription>Enter details for new inventory item</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Material Type</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select material" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="plastic">Plastic Bottles</SelectItem>
                    <SelectItem value="paper">Paper/Cardboard</SelectItem>
                    <SelectItem value="metal">Metals</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Quantity (kg)</Label>
                <Input type="number" placeholder="Enter quantity" className="mt-2" />
              </div>
              <div>
                <Label>Notes (Optional)</Label>
                <Input placeholder="Additional notes..." className="mt-2" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
              <Button className="bg-[#2D6A4F]" onClick={() => {
                toast.success('Item added to inventory');
                setAddDialogOpen(false);
              }}>
                Add to Inventory
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
