import { useEffect } from "react";

declare const uploadcare: any;

interface FileUploaderProps {
  onUpload: (url: string) => void;
}

export function FileUploader({ onUpload }: FileUploaderProps) {
  useEffect(() => {
    const input = document.getElementById("uploadcare-input");
    if (!input) return;

    uploadcare.Widget(input).onUploadComplete((file: any) => {
      onUpload(file.cdnUrl);
    });
  }, []);

  return (
    <div className="flex flex-col items-center gap-2">
      <input
        id="uploadcare-input"
        type="hidden"
        role="uploadcare-uploader"
        data-public-key="386204f1731c43c49f60"
      />
    </div>
  );
}
