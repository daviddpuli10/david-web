import { useState } from "react";
import { useTRPC, useTRPCClient } from "~/trpc/react";
import { useQuery } from "@tanstack/react-query";
import { Upload, X, FileText, FileSpreadsheet, Presentation, ImageIcon, File } from "lucide-react";
import toast from "react-hot-toast";

interface FileUploadProps {
  bucket: "project-documents";
  currentFiles?: string[];
  onFilesChange: (filePaths: string[]) => void;
  label?: string;
  accept?: string;
}

const getFileIcon = (fileName: string) => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'xlsx':
    case 'xls':
    case 'csv':
      return <FileSpreadsheet className="h-8 w-8 text-green-600" />;
    case 'pptx':
    case 'ppt':
      return <Presentation className="h-8 w-8 text-orange-600" />;
    case 'pdf':
      return <FileText className="h-8 w-8 text-red-600" />;
    case 'jpg':
    case 'jpeg':
    case 'png':
    case 'gif':
    case 'webp':
      return <ImageIcon className="h-8 w-8 text-blue-600" />;
    default:
      return <File className="h-8 w-8 text-gray-600" />;
  }
};

const getFileName = (filePath: string) => {
  return filePath.split('/').pop() || filePath;
};

export function FileUpload({
  bucket,
  currentFiles = [],
  onFilesChange,
  label = "Documents",
  accept = ".xlsx,.xls,.pptx,.ppt,.pdf,image/*",
}: FileUploadProps) {
  const trpc = useTRPC();
  const trpcClient = useTRPCClient();
  const [uploading, setUploading] = useState(false);

  const minioBaseUrlQuery = useQuery(trpc.getMinioBaseUrl.queryOptions());
  const baseUrl = minioBaseUrlQuery.data?.baseUrl || "";

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File must be smaller than 10MB");
      return;
    }

    try {
      setUploading(true);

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
          "Content-Type": file.type || "application/octet-stream",
        },
      });

      if (!uploadResponse.ok) {
        throw new Error("Upload failed");
      }

      onFilesChange([...currentFiles, fullPath]);
      toast.success("File uploaded successfully");
      
      // Reset input
      e.target.value = "";
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = (index: number) => {
    onFilesChange(currentFiles.filter((_, i) => i !== index));
  };

  return (
    <div>
      <label className="block text-sm font-semibold text-brand-black mb-2">
        {label}
      </label>

      <div className="space-y-4">
        {currentFiles.length > 0 && (
          <div className="space-y-2">
            {currentFiles.map((filePath, index) => {
              const fileName = getFileName(filePath);
              const fileUrl = `${baseUrl}/${filePath}`;
              const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(fileName);

              return (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border-2 border-gray-200"
                >
                  {isImage ? (
                    <img
                      src={fileUrl}
                      alt={fileName}
                      className="h-12 w-12 object-cover rounded"
                    />
                  ) : (
                    <div className="flex-shrink-0">
                      {getFileIcon(fileName)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-brand-blue-neon hover:underline truncate block"
                    >
                      {fileName}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemove(index)}
                    className="flex-shrink-0 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    disabled={uploading}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-brand-blue-neon transition-colors">
          <Upload className="h-10 w-10 text-gray-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">
            Click to upload documents
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Excel, PowerPoint, PDF, or images up to 10MB
          </p>
          
          <input
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            disabled={uploading}
            className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-brand-blue-neon file:text-brand-white-pure hover:file:bg-brand-blue-dark file:cursor-pointer cursor-pointer disabled:opacity-50"
          />
        </div>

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
