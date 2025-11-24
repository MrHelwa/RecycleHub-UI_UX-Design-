import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function ManageMaterials() {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<any>(null);

  const materials = [
    { id: 'M001', name: 'Plastic Bottles', buyingPrice: 25, sellingPrice: 35, status: 'active', image: 'https://images.unsplash.com/photo-1557344252-4d5c9909579c?w=200', icon: '♻️' },
    { id: 'M002', name: 'Paper/Cardboard', buyingPrice: 15, sellingPrice: 22, status: 'active', image: 'https://images.unsplash.com/photo-1719600804011-3bff3909b183?w=200', icon: '📄' },
    { id: 'M003', name: 'Metals', buyingPrice: 40, sellingPrice: 55, status: 'active', image: 'https://images.unsplash.com/photo-1625662276901-4a7ec44fbeed?w=200', icon: '🔧' },
    { id: 'M004', name: 'Electronics', buyingPrice: 35, sellingPrice: 48, status: 'active', image: 'https://images.unsplash.com/photo-1612965110667-4175024b0dcc?w=200', icon: '💻' },
  ];

  return (
    <DashboardLayout userRole="admin" userName="Admin User">
      <div className="space-y-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl text-[#212529] mb-2">Manage Materials</h1>
            <p className="text-gray-600">Add, edit or remove recyclable materials and their prices</p>
          </div>
          <Button className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90" onClick={() => {
            setSelectedMaterial(null);
            setEditDialogOpen(true);
          }}>
            <Plus className="w-4 h-4 mr-2" />
            Add New Material
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {materials.map((material) => (
            <Card key={material.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
                  <ImageWithFallback
                    src={material.image}
                    alt={material.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center mb-3">
                  <div className="text-3xl mb-2">{material.icon}</div>
                  <h3 className="text-lg text-[#212529] mb-1">{material.name}</h3>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Buying Price:</span>
                    <span className="text-[#2D6A4F]">₹{material.buyingPrice}/kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Selling Price:</span>
                    <span className="text-[#0077B6]">₹{material.sellingPrice}/kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Status:</span>
                    <Badge className={material.status === 'active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-700'}>
                      {material.status}
                    </Badge>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      setSelectedMaterial(material);
                      setEditDialogOpen(true);
                    }}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      setSelectedMaterial(material);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Edit/Add Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedMaterial ? 'Edit Material' : 'Add New Material'}</DialogTitle>
              <DialogDescription>
                {selectedMaterial ? 'Update material information and pricing' : 'Enter details for the new material'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Material Name</Label>
                  <Input defaultValue={selectedMaterial?.name} placeholder="e.g., Glass Bottles" className="mt-2" />
                </div>
                <div>
                  <Label>Icon/Emoji</Label>
                  <Input defaultValue={selectedMaterial?.icon} placeholder="🔄" className="mt-2" />
                </div>
              </div>
              <div>
                <Label>Description</Label>
                <Textarea placeholder="Describe the material..." className="mt-2" rows={3} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label>Buying Price (₹/kg)</Label>
                  <Input type="number" defaultValue={selectedMaterial?.buyingPrice} placeholder="25" className="mt-2" />
                </div>
                <div>
                  <Label>Selling Price (₹/kg)</Label>
                  <Input type="number" defaultValue={selectedMaterial?.sellingPrice} placeholder="35" className="mt-2" />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Label>Active Status</Label>
                <Switch defaultChecked={selectedMaterial?.status === 'active'} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setEditDialogOpen(false)}>Cancel</Button>
              <Button className="bg-[#2D6A4F]" onClick={() => {
                toast.success(selectedMaterial ? 'Material updated' : 'Material added');
                setEditDialogOpen(false);
              }}>
                {selectedMaterial ? 'Save Changes' : 'Add Material'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete Material</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete "{selectedMaterial?.name}"? This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
              <Button variant="destructive" onClick={() => {
                toast.success('Material deleted');
                setDeleteDialogOpen(false);
              }}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
