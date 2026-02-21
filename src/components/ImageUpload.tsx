import { useState } from "react";
import { useTRPC, useTRPCClient } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { Upload, X, ImagePlus } from "lucide-react";
import toast from "react-hot-toast";

interface ImageUploadProps {
  bucket: "blog-images" | "project-images";
  currentImage?: string | null;
  onImageChange: (imagePath: string | null) => void;
  label?: string;
}

export function ImageUpload({
  bucket,
  currentImage,
  onImageChange,
  label = "Image",
}: ImageUploadProps) {
  const trpc = useTRPC();
  const trpcClient = useTRPCClient();
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const minioBaseUrlQuery = useQuery(trpc.getMinioBaseUrl.queryOptions());
  const baseUrl = minioBaseUrlQuery.data?.baseUrl || "";

  const fullImageUrl = currentImage ? `${baseUrl}/${currentImage}` : null;

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB");
      return;
    }

    try {
      setUploading(true);

      // Generate preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);

      // Get upload URL
      const { uploadUrl, fullPath } = await trpcClient.generateUploadUrl.mutate({
        bucket,
        fileName: file.name,
      });

      // Upload file
      const uploadResponse = await fetch(uploadUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      });

      if (!uploadResponse.ok) {
        throw new Error("Upload failed");
      }

      onImageChange(fullPath);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image");
      setPreviewUrl(null);
    } finally {
      setUploading(false);
    }
  };

  const handleClear = () => {
    onImageChange(null);
    setPreviewUrl(null);
  };

  const displayUrl = previewUrl || fullImageUrl;

  return (
    <div>
      <label className="block text-sm font-semibold text-brand-black mb-2">
        {label}
      </label>

      <div className="space-y-4">
        {displayUrl ? (
          <div className="relative">
            <img
              src={displayUrl}
              alt="Preview"
              className="w-full h-48 object-cover rounded-lg border-2 border-gray-300"
            />
            <button
              type="button"
              onClick={handleClear}
              className="absolute top-2 right-2 p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              disabled={uploading}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-brand-blue-neon transition-colors">
            <ImagePlus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-sm text-gray-600 mb-2">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
          </div>
        )}

        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          disabled={uploading}
          className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-blue-neon file:text-brand-white-pure hover:file:bg-brand-blue-dark file:cursor-pointer cursor-pointer disabled:opacity-50"
        />

        {uploading && (
          <div className="flex items-center gap-2 text-sm text-brand-blue-neon">
            <Upload className="h-4 w-4 animate-pulse" />
            Uploading...
          </div>
        )}
      </div>
    </div>
  );
}
