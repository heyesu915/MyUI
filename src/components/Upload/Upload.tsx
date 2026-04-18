import "../../styles/ui.css";
import React, { useState } from "react";

type UploadProps = {
  label: string;
  multiple: boolean;
};

export function Upload({ label, multiple }: UploadProps) {
  const [files, setFiles] = useState<File[]>([]);

  function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const list = event.target.files;

    if (list) {
      setFiles(Array.from(list));
    } else {
      setFiles([]);
    }
  }

  return (
    <div className="ui-box ui-upload">
      <div className="ui-title">{label}</div>
      <input
        className="ui-upload-input"
        type="file"
        multiple={multiple}
        onChange={onChange}
      />
      <div className="ui-upload-list">
        {files.map((file) => (
          <div key={file.name}>{file.name}</div>
        ))}
      </div>
    </div>
  );
}


