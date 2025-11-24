import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Upload, Scale, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';
import DashboardLayout from './DashboardLayout';

export default function CompletePickup() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [actualWeight, setActualWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const pickup = {
    requestId: 'REQ104',
    user: 'Amit Patel',
    material: 'Cardboard',
    estimatedWeight: '25 kg',
    pricePerKg: 15,
  };

  const earnings = actualWeight ? (parseFloat(actualWeight) * pickup.pricePerKg).toFixed(2) : '0';

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles([...uploadedFiles, ...Array.from(e.target.files)]);
    }
  };

  const handleComplete = () => {
    if (!actualWeight || uploadedFiles.length === 0) {
      toast.error('Please enter weight and upload photos');
      return;
    }

    toast.success('Pickup completed successfully!');
    navigate('/driver/dashboard');
  };

  return (
    <DashboardLayout userRole="driver" userName="Rajesh Kumar">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl text-[#212529] mb-2">Complete Pickup</h1>
          <p className="text-gray-600">Enter final details to complete the pickup</p>
        </div>

        {/* Request Details */}
        <Card>
          <CardHeader>
            <CardTitle>Request Details</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Request ID</p>
                <p>{pickup.requestId}</p>
              </div>
              <div>
                <p className="text-gray-600">Customer</p>
                <p>{pickup.user}</p>
              </div>
              <div>
                <p className="text-gray-600">Material</p>
                <p>{pickup.material}</p>
              </div>
              <div>
                <p className="text-gray-600">Estimated Weight</p>
                <p>{pickup.estimatedWeight}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actual Weight */}
        <Card>
          <CardHeader>
            <CardTitle>Actual Weight</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="weight">Weight (kg) *</Label>
              <div className="relative mt-2">
                <Scale className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  id="weight"
                  type="number"
                  placeholder="Enter actual weight"
                  value={actualWeight}
                  onChange={(e) => setActualWeight(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {actualWeight && (
              <div className="p-4 bg-[#F8F9FA] rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Earnings for this pickup</p>
                <p className="text-2xl text-[#2D6A4F]">₹{earnings}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Photo Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Proof of Collection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Upload Photos *</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#2D6A4F] transition-colors mt-2">
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-600 mb-2">Drag and drop images here, or click to browse</p>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  Browse Files
                </Button>
              </div>
              {uploadedFiles.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="bg-[#F8F9FA] px-3 py-2 rounded text-sm">
                      {file.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Notes (Optional)</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Any additional comments..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
            />
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-4">
          <Button variant="outline" className="flex-1" onClick={() => navigate('/driver/dashboard')}>
            Cancel
          </Button>
          <Button className="flex-1 bg-[#2D6A4F] hover:bg-[#2D6A4F]/90" onClick={handleComplete}>
            Mark as Completed
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
