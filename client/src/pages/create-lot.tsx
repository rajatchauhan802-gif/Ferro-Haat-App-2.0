import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { insertLotSchema } from "@shared/schema";
import { z } from "zod";
import { Upload, Image as ImageIcon } from "lucide-react";
import { ObjectUploader } from "@/components/ObjectUploader";
import type { UploadResult } from "@uppy/core";

const createLotFormSchema = insertLotSchema.extend({
  sourceType: z.enum(["ELV", "C&D", "PROMPT", "LMS", "HMS", "OTHER"]),
  estimatedWeight: z.string().refine((val) => {
    const num = parseFloat(val);
    return !isNaN(num) && num > 0;
  }, "Weight must be greater than 0"),
  pickupSlot: z.object({
    requestedDate: z.string().optional(),
    requestedTimeWindow: z.enum(["MORNING", "AFTERNOON", "EVENING", "FLEXIBLE"]).optional(),
    urgentPickup: z.boolean().optional(),
  }).optional(),
});

type CreateLotForm = z.infer<typeof createLotFormSchema>;

export default function CreateLot() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);

  const form = useForm<CreateLotForm>({
    resolver: zodResolver(createLotFormSchema),
    defaultValues: {
      sourceType: "ELV",
      estimatedWeight: "",
      preProcessingChecklist: {
        depolluted: false,
        segregated: false,
        sizedCorrectly: false,
        noSealedContainers: false,
      },
      pickupSlot: {
        requestedTimeWindow: "FLEXIBLE",
        urgentPickup: false,
      },
      photos: [],
      videos: [],
    },
  });

  const createLotMutation = useMutation({
    mutationFn: async (data: CreateLotForm) => {
      const response = await apiRequest("POST", "/api/lots", data);
      const result = await response.json();
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/lots"] });
      toast({
        title: "Success",
        description: "Lot created successfully",
      });
      setLocation("/lots");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: CreateLotForm) => {
    createLotMutation.mutate({
      ...data,
      photos: uploadedPhotos,
    });
  };

  const handlePhotoUpload = async () => {
    const response = await apiRequest("POST", "/api/objects/upload", {});
    const data = await response.json();
    return {
      method: "PUT" as const,
      url: data.uploadURL,
    };
  };

  const handlePhotoComplete = (result: UploadResult<Record<string, unknown>, Record<string, unknown>>) => {
    if (result.successful && result.successful.length > 0) {
      const urls = result.successful
        .map((file) => file.uploadURL)
        .filter((url): url is string => typeof url === 'string');
      setUploadedPhotos((prev) => [...prev, ...urls]);
      toast({
        title: "Photos uploaded",
        description: `${result.successful.length} photo(s) uploaded successfully`,
      });
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-create-lot-title">Create New Lot</h1>
        <p className="text-muted-foreground">Submit a new scrap metal lot for quality testing and grading</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Lot Information</CardTitle>
              <CardDescription>Basic details about the scrap metal lot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="sourceType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Source Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-source-type">
                          <SelectValue placeholder="Select source type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ELV">ELV (End-of-Life Vehicles)</SelectItem>
                        <SelectItem value="C&D">C&D (Construction & Demolition)</SelectItem>
                        <SelectItem value="PROMPT">Prompt Scrap</SelectItem>
                        <SelectItem value="LMS">Light Melting Scrap (LMS)</SelectItem>
                        <SelectItem value="HMS">Heavy Melting Scrap (HMS)</SelectItem>
                        <SelectItem value="OTHER">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="estimatedWeight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Weight (kg)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="1500"
                        {...field}
                        data-testid="input-estimated-weight"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pickup Scheduling</CardTitle>
              <CardDescription>Request a pickup time for your lot</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="pickupSlot.requestedDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Preferred Pickup Date</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        {...field}
                        min={new Date().toISOString().split('T')[0]}
                        data-testid="input-pickup-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pickupSlot.requestedTimeWindow"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time Window</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-time-window">
                          <SelectValue placeholder="Select time window" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="MORNING">Morning (8 AM - 12 PM)</SelectItem>
                        <SelectItem value="AFTERNOON">Afternoon (12 PM - 4 PM)</SelectItem>
                        <SelectItem value="EVENING">Evening (4 PM - 8 PM)</SelectItem>
                        <SelectItem value="FLEXIBLE">Flexible (Anytime)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pickupSlot.urgentPickup"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-urgent-pickup"
                      />
                    </FormControl>
                    <FormLabel className="font-normal">Mark as urgent pickup (within 24 hours)</FormLabel>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pre-Processing Checklist</CardTitle>
              <CardDescription>Confirm that the lot meets quality requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="preProcessingChecklist.depolluted"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-depolluted"
                      />
                    </FormControl>
                    <FormLabel className="font-normal">Depolluted (fluids, batteries removed)</FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="preProcessingChecklist.segregated"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-segregated"
                      />
                    </FormControl>
                    <FormLabel className="font-normal">Properly segregated by type</FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="preProcessingChecklist.sizedCorrectly"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-sized"
                      />
                    </FormControl>
                    <FormLabel className="font-normal">Sized correctly for processing</FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="preProcessingChecklist.noSealedContainers"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3 space-y-0">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-no-sealed"
                      />
                    </FormControl>
                    <FormLabel className="font-normal">No sealed containers present</FormLabel>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Photos</CardTitle>
              <CardDescription>Upload photos of the scrap lot (max 10MB per file)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ObjectUploader
                maxNumberOfFiles={10}
                maxFileSize={10485760}
                onGetUploadParameters={handlePhotoUpload}
                onComplete={handlePhotoComplete}
                data-testid="button-upload-photos"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Photos
              </ObjectUploader>

              {uploadedPhotos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-4">
                  {uploadedPhotos.map((url, index) => (
                    <div key={index} className="relative aspect-square border border-border rounded-lg overflow-hidden bg-muted" data-testid={`uploaded-photo-${index}`}>
                      <ImageIcon className="w-full h-full p-8 text-muted-foreground" />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button type="button" variant="outline" onClick={() => setLocation("/lots")} data-testid="button-cancel">
              Cancel
            </Button>
            <Button type="submit" disabled={createLotMutation.isPending} data-testid="button-submit">
              {createLotMutation.isPending ? "Creating..." : "Create Lot"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
