import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Upload,
  Calendar,
  IndianRupee,
  CheckCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Progress } from "./ui/progress";
import { Calendar as CalendarComponent } from "./ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { toast } from "sonner@2.0.3";
import DashboardLayout from "./DashboardLayout";
import { format } from "date-fns";

export default function SubmitPickupRequest() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [weight, setWeight] = useState("");
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>(
    [],
  );

  const materials = [
    {
      id: "plastic",
      name: "Plastic Bottles",
      price: 25,
      icon: "♻️",
      image:
        "https://images.unsplash.com/photo-1557344252-4d5c9909579c?w=400",
    },
    {
      id: "paper",
      name: "Paper/Cardboard",
      price: 15,
      icon: "📄",
      image:
        "https://images.unsplash.com/photo-1719600804011-3bff3909b183?w=400",
    },
    {
      id: "metal",
      name: "Metals",
      price: 40,
      icon: "🔧",
      image:
        "https://images.unsplash.com/photo-1625662276901-4a7ec44fbeed?w=400",
    },
    {
      id: "electronics",
      name: "Electronics",
      price: 35,
      icon: "💻",
      image:
        "https://images.unsplash.com/photo-1612965110667-4175024b0dcc?w=400",
    },
  ];

  const timeSlots = [
    { id: "9-11", label: "9:00 AM - 11:00 AM" },
    { id: "11-1", label: "11:00 AM - 1:00 PM" },
    { id: "2-4", label: "2:00 PM - 4:00 PM" },
    { id: "4-6", label: "4:00 PM - 6:00 PM" },
  ];

  const selectedMaterialData = materials.find(
    (m) => m.id === selectedMaterial,
  );
  const estimatedEarnings =
    selectedMaterialData && weight
      ? (
          selectedMaterialData.price * parseFloat(weight)
        ).toFixed(2)
      : "0";

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files) {
      setUploadedFiles([
        ...uploadedFiles,
        ...Array.from(e.target.files),
      ]);
    }
  };

  const handleSubmit = () => {
    if (
      !selectedMaterial ||
      !weight ||
      !date ||
      !timeSlot ||
      uploadedFiles.length === 0
    ) {
      toast.error("Please complete all steps");
      return;
    }

    toast.success("Pickup request submitted successfully!");
    navigate("/individual/requests");
  };

  const progress = (step / 4) * 100;

  return (
    <DashboardLayout
      userRole="individual"
      userName="Priya Sharma"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl text-[#212529] mb-2">
            Submit Pickup Request
          </h1>
          <p className="text-gray-600">
            Fill in the details to schedule your material pickup
          </p>
        </div>

        {/* Progress Indicator */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex justify-between mb-4 text-sm">
              <span
                className={
                  step >= 1 ? "text-[#2D6A4F]" : "text-gray-400"
                }
              >
                Select Material
              </span>
              <span
                className={
                  step >= 2 ? "text-[#2D6A4F]" : "text-gray-400"
                }
              >
                Enter Details
              </span>
              <span
                className={
                  step >= 3 ? "text-[#2D6A4F]" : "text-gray-400"
                }
              >
                Schedule Pickup
              </span>
              <span
                className={
                  step >= 4 ? "text-[#2D6A4F]" : "text-gray-400"
                }
              >
                Review & Submit
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>
                  {step === 1 && "Select Material Type"}
                  {step === 2 && "Material Details"}
                  {step === 3 && "Schedule Pickup"}
                  {step === 4 && "Review Your Request"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Step 1: Material Selection */}
                {step === 1 && (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {materials.map((material) => (
                      <Card
                        key={material.id}
                        className={`cursor-pointer transition-all hover:shadow-lg ${
                          selectedMaterial === material.id
                            ? "ring-2 ring-[#2D6A4F]"
                            : ""
                        }`}
                        onClick={() =>
                          setSelectedMaterial(material.id)
                        }
                      >
                        <CardContent className="p-6">
                          <div className="text-4xl mb-3">
                            {material.icon}
                          </div>
                          <h3 className="text-lg text-[#212529] mb-1">
                            {material.name}
                          </h3>
                          <p className="text-[#2D6A4F]">
                            ₹{material.price}/kg
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}

                {/* Step 2: Details */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="weight">
                        Estimated Weight (kg) *
                      </Label>
                      <Input
                        id="weight"
                        type="number"
                        placeholder="Enter weight in kg"
                        value={weight}
                        onChange={(e) =>
                          setWeight(e.target.value)
                        }
                        min="1"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Upload Photos *</Label>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#2D6A4F] transition-colors">
                        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <p className="text-gray-600 mb-2">
                          Drag and drop images here, or click to
                          browse
                        </p>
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
                          onClick={() =>
                            document
                              .getElementById("file-upload")
                              ?.click()
                          }
                        >
                          Browse Files
                        </Button>
                      </div>
                      {uploadedFiles.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {uploadedFiles.map((file, index) => (
                            <div
                              key={index}
                              className="bg-[#F8F9FA] px-3 py-2 rounded text-sm"
                            >
                              {file.name}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 3: Schedule */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label>Pickup Date *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start"
                          >
                            <Calendar className="w-4 h-4 mr-2" />
                            {date
                              ? format(date, "PPP")
                              : "Select a date"}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0"
                          align="start"
                        >
                          <CalendarComponent
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(date) =>
                              date < new Date()
                            }
                          />
                        </PopoverContent>
                      </Popover>
                    </div> 

                    <div className="space-y-2">
                      <Label>Time Slot *</Label>
                      <RadioGroup
                        value={timeSlot}
                        onValueChange={setTimeSlot}
                      >
                        <div className="space-y-3">
                          {timeSlots.map((slot) => (
                            <div
                              key={slot.id}
                              className="flex items-center space-x-2"
                            >
                              <RadioGroupItem
                                value={slot.id}
                                id={slot.id}
                              />
                              <Label
                                htmlFor={slot.id}
                                className="cursor-pointer"
                              >
                                {slot.label}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </RadioGroup>
                    </div>
                  </div>
                )}

                {/* Step 4: Review */}
                {step === 4 && (
                  <div className="space-y-4">
                    <div className="bg-[#F8F9FA] p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <h3 className="text-lg text-[#212529]">
                          Request Summary
                        </h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Material:
                          </span>
                          <span>
                            {selectedMaterialData?.name}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Weight:
                          </span>
                          <span>{weight} kg</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Date:
                          </span>
                          <span>
                            {date ? format(date, "PPP") : "-"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Time:
                          </span>
                          <span>
                            {
                              timeSlots.find(
                                (s) => s.id === timeSlot,
                              )?.label
                            }
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">
                            Photos:
                          </span>
                          <span>
                            {uploadedFiles.length} uploaded
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                  {step > 1 && (
                    <Button
                      variant="outline"
                      onClick={() => setStep(step - 1)}
                    >
                      Back
                    </Button>
                  )}
                  {step < 4 ? (
                    <Button
                      onClick={() => setStep(step + 1)}
                      className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90 ml-auto"
                      disabled={
                        (step === 1 && !selectedMaterial) ||
                        (step === 2 &&
                          (!weight ||
                            uploadedFiles.length === 0)) ||
                        (step === 3 && (!date || !timeSlot))
                      }
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmit}
                      className="bg-[#2D6A4F] hover:bg-[#2D6A4F]/90 ml-auto"
                    >
                      Submit Request
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Summary Sidebar */}
          <div>
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Earnings Estimate</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedMaterialData && (
                  <>
                    <div className="flex items-center gap-3 p-3 bg-[#F8F9FA] rounded">
                      <div className="text-3xl">
                        {selectedMaterialData.icon}
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">
                          Material
                        </p>
                        <p>{selectedMaterialData.name}</p>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">
                          Rate per kg:
                        </span>
                        <span>
                          ₹{selectedMaterialData.price}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">
                          Weight:
                        </span>
                        <span>{weight || 0} kg</span>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">
                            Estimated Earnings
                          </p>
                          <p className="text-2xl text-[#2D6A4F] flex items-center gap-1">
                            <IndianRupee className="w-5 h-5" />
                            {estimatedEarnings}
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {!selectedMaterial && (
                  <div className="text-center text-gray-400 py-8">
                    <p>
                      Select a material to see earnings estimate
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}