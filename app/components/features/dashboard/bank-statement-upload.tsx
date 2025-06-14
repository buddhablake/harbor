"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  Box,
  Text,
  Flex,
  Button,
  Heading,
  Progress,
  Card,
} from "@radix-ui/themes";
import { 
  UploadIcon, 
  FileIcon, 
  CheckIcon,
  CrossCircledIcon 
} from "@radix-ui/react-icons";
import { FormField } from "@/app/components/ui/form-error";

const uploadSchema = z.object({
  file: z
    .custom<File>()
    .refine((file) => file instanceof File, "Please select a file")
    .refine(
      (file) => ["application/pdf", "text/csv", "text/plain"].includes(file.type),
      "Only PDF, CSV, and TXT files are supported"
    )
    .refine(
      (file) => file.size <= 10 * 1024 * 1024, // 10MB
      "File size must be less than 10MB"
    ),
});

type UploadFormData = z.infer<typeof uploadSchema>;

interface BankStatementUploadProps {
  open: boolean;
  onCancel: () => void;
  onSuccess: () => void;
}

export function BankStatementUpload({
  open,
  onCancel,
  onSuccess,
}: BankStatementUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<UploadFormData>({
    resolver: zodResolver(uploadSchema),
  });

  const selectedFile = form.watch("file");

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      form.setValue("file", files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      form.setValue("file", files[0]);
    }
  };

  const onSubmit = async (data: UploadFormData) => {
    setIsUploading(true);
    setUploadProgress(0);

    try {
      const formData = new FormData();
      formData.append("file", data.file);

      // Simulate progress for better UX
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => Math.min(prev + 10, 90));
      }, 200);

      const response = await fetch("/api/bank-statement/upload", {
        method: "POST",
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (response.ok) {
        const result = await response.json();
        
        // Show success message briefly
        setTimeout(() => {
          form.reset();
          setUploadProgress(0);
          onSuccess();
        }, 1000);
      } else {
        const error = await response.json();
        form.setError("root", { message: error.error || "Upload failed" });
      }
    } catch (error) {
      console.error("Upload error:", error);
      form.setError("root", { message: "Upload failed. Please try again." });
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    form.reset();
    setUploadProgress(0);
    onCancel();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <Dialog.Root open={open} onOpenChange={handleCancel}>
      <Dialog.Content maxWidth="600px">
        <Flex direction="column" gap="3" align="center" mb="4">
          <UploadIcon color="blue" width="24" height="24" />
          <Dialog.Title>Upload Bank Statement</Dialog.Title>
          <Dialog.Description>
            Upload your bank statement (PDF, CSV, or TXT) and our AI will automatically 
            extract and categorize your transactions.
          </Dialog.Description>
        </Flex>

        <Box asChild>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <Flex direction="column" gap="4">
              {/* File Upload Area */}
              <FormField
                label="Select your bank statement file"
                error={form.formState.errors.file}
                helpText="💡 Supported formats: PDF, CSV, TXT (max 10MB)"
              >
                <Card
                  style={{
                    padding: "32px",
                    border: `2px dashed ${isDragOver ? "#0078d4" : "#e5e5e5"}`,
                    backgroundColor: isDragOver ? "#f0f8ff" : "transparent",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Flex direction="column" align="center" gap="3">
                    {selectedFile ? (
                      <>
                        <FileIcon width="48" height="48" color="blue" />
                        <Text size="4" weight="medium">
                          {selectedFile.name}
                        </Text>
                        <Text size="2" color="gray">
                          {formatFileSize(selectedFile.size)}
                        </Text>
                        <Button size="2" variant="soft" type="button">
                          Change File
                        </Button>
                      </>
                    ) : (
                      <>
                        <UploadIcon width="48" height="48" color="gray" />
                        <Text size="4" weight="medium">
                          Drag and drop your file here
                        </Text>
                        <Text size="2" color="gray">
                          or click to browse files
                        </Text>
                      </>
                    )}
                  </Flex>
                </Card>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.csv,.txt"
                  style={{ display: "none" }}
                  onChange={handleFileSelect}
                />
              </FormField>

              {/* Upload Progress */}
              {isUploading && (
                <Box>
                  <Flex justify="between" align="center" mb="2">
                    <Text size="2" weight="medium">
                      Processing your bank statement...
                    </Text>
                    <Text size="2" color="gray">
                      {uploadProgress}%
                    </Text>
                  </Flex>
                  <Progress value={uploadProgress} />
                  <Text size="1" color="gray" mt="2">
                    Our AI is extracting and categorizing your transactions
                  </Text>
                </Box>
              )}

              {/* Root error */}
              {form.formState.errors.root && (
                <Flex align="center" gap="2" p="3" style={{ backgroundColor: "#fef2f2", borderRadius: "6px" }}>
                  <CrossCircledIcon color="red" />
                  <Text size="2" color="red" weight="medium">
                    {form.formState.errors.root.message}
                  </Text>
                </Flex>
              )}

              {/* Success state */}
              {uploadProgress === 100 && !form.formState.errors.root && (
                <Flex align="center" gap="2" p="3" style={{ backgroundColor: "#f0fdf4", borderRadius: "6px" }}>
                  <CheckIcon color="green" />
                  <Text size="2" color="green" weight="medium">
                    Bank statement processed successfully!
                  </Text>
                </Flex>
              )}
            </Flex>

            <Flex gap="3" mt="6" justify="end">
              <Dialog.Close>
                <Button type="button" variant="soft" color="gray" disabled={isUploading}>
                  Cancel
                </Button>
              </Dialog.Close>
              <Button 
                type="submit" 
                variant="solid" 
                disabled={isUploading || !selectedFile}
              >
                {isUploading ? (
                  <>Processing...</>
                ) : (
                  <>
                    <UploadIcon />
                    Process Bank Statement
                  </>
                )}
              </Button>
            </Flex>
          </form>
        </Box>
      </Dialog.Content>
    </Dialog.Root>
  );
}