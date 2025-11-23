import { useState, useEffect, useRef } from "react";
import "react-quill-new/dist/quill.snow.css";
import "react-quill-new/dist/quill.core.css";
import "react-quill-new/dist/quill.bubble.css";

let QuillEditor: any = null; // module-level cache

const RichTextEditor = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (content: string) => void;
}) => {
  const [editorValue, setEditorValue] = useState(value || "");
  const [isClient, setIsClient] = useState(false);
  const [ReactQuill, setReactQuill] = useState<any>(null);
  const initialized = useRef(false);

  // Load ReactQuill only on client-side
  useEffect(() => {
    setIsClient(true);

    if (typeof window !== "undefined") {
      import("react-quill-new").then((mod) => {
        QuillEditor = mod.default;
        setReactQuill(() => mod.default);
      });
    }
  }, []);

  // Safe DOM usage for toolbar cleanup
  useEffect(() => {
    if (!isClient) return;

    if (!initialized.current) {
      initialized.current = true;

      setTimeout(() => {
        if (typeof window === "undefined") return;

        const toolbars = window.document.querySelectorAll(".ql-toolbar");
        toolbars.forEach((toolbar, index) => {
          if (index > 0) toolbar.remove();
        });
      }, 100);
    }
  }, [isClient]);

  // Prevent SSR errors — render nothing until client
  if (!isClient || !ReactQuill) return null;

  return (
    <div className="relative custom-editor">
      <ReactQuill
        theme="snow"
        value={editorValue}
        onChange={(content: string) => {
          setEditorValue(content);
          onChange(content);
        }}
        modules={{
          toolbar: [
            [{ font: [] }],
            [{ header: [1, 2, 3, 4, 5, 6, false] }],
            [{ size: ["small", false, "large", "huge"] }],
            ["bold", "italic", "underline", "strike"],
            [{ color: [] }, { background: [] }],
            [{ script: "sub" }, { script: "super" }],
            [{ list: "ordered" }, { list: "bullet" }],
            [{ indent: "-1" }, { indent: "+1" }],
            [{ align: [] }],
            ["blockquote", "code-block"],
            ["link", "image", "video"],
            ["clean"],
          ],
        }}
        placeholder="Write a detailed product description here.."
        className="custom-editor"
        style={{ minHeight: "250px" }}
      />

      <style>{`
        .custom-editor .ql-toolbar {
          border: 1px solid #374151;
          border-bottom: none;
          border-radius: 6px 6px 0 0;
          background: #1f2937;
        }
        .custom-editor .ql-container {
          border: 1px solid #374151;
          border-radius: 0 0 6px 6px;
          background: transparent;
        }
        .custom-editor .ql-editor {
          color: #fff;
          min-height: 250px;
        }
        .custom-editor .ql-toolbar button:hover,
        .custom-editor .ql-toolbar button.ql-active {
          color: #60a5fa;
        }
        .custom-editor .ql-snow .ql-stroke {
          stroke: #d1d5db;
        }
        .custom-editor .ql-snow .ql-fill {
          fill: #d1d5db;
        }
      `}</style>
    </div>
  );
};

export default RichTextEditor;
export { RichTextEditor };
