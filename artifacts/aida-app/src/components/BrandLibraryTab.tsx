import { useRef, useState } from "react";
import { Upload, Download, ImageIcon, FileText, FolderOpen } from "lucide-react";
import { useBrand, LibraryFile, Brand } from "@/context/BrandContext";

type Folder = "Logos" | "Brand Files" | "Guidelines" | "Reference Assets";
const FOLDERS: Folder[] = ["Logos", "Brand Files", "Guidelines", "Reference Assets"];

interface Props { brand: Brand; }

export default function BrandLibraryTab({ brand }: Props) {
  const { addLibraryFile } = useBrand();
  const [activeFolder, setActiveFolder] = useState<Folder>("Logos");
  const fileRef = useRef<HTMLInputElement>(null);

  const folderFiles = brand.libraryFiles.filter((f) => f.folder === activeFolder);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      addLibraryFile(brand.id, {
        name: file.name,
        folder: activeFolder,
        url: reader.result as string,
        fileType: file.type.startsWith("image") ? "image" : "document",
      });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Folder pills */}
      <div className="flex-shrink-0 flex gap-2 px-4 py-3 border-b border-[#F5F6FA] overflow-x-auto">
        {FOLDERS.map((f) => {
          const count = brand.libraryFiles.filter((lf) => lf.folder === f).length;
          const isActive = activeFolder === f;
          return (
            <button
              key={f}
              onClick={() => setActiveFolder(f)}
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border whitespace-nowrap transition-all"
              style={isActive
                ? { background: "#EEE9FF", color: "#6B4EFF", borderColor: "rgba(107,78,255,0.3)" }
                : { background: "#F5F6FA", color: "#6B7280", borderColor: "#E2E4EA" }}
            >
              {f}
              {count > 0 && (
                <span className="text-[10px] px-1.5 rounded-full" style={isActive ? { background: "#6B4EFF", color: "#fff" } : { background: "#E2E4EA", color: "#9CA3AF" }}>
                  {count}
                </span>
              )}
            </button>
          );
        })}

        <button
          onClick={() => fileRef.current?.click()}
          className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-white bg-[#6B4EFF] px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-[#5a3de8] transition-colors flex-shrink-0"
        >
          <Upload className="w-3 h-3" />
          Upload
        </button>
        <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.svg,.pdf,.docx" className="hidden" onChange={handleUpload} />
      </div>

      {/* Files grid */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {folderFiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-12 text-center">
            <div
              onClick={() => fileRef.current?.click()}
              className="w-16 h-16 border-2 border-dashed border-[#E2E4EA] rounded-2xl flex items-center justify-center mb-3 cursor-pointer hover:border-[#6B4EFF]/40 hover:bg-[#EEE9FF]/20 transition-all"
            >
              <Upload className="w-6 h-6 text-[#C4C9D4]" />
            </div>
            <p className="text-sm font-semibold text-[#374151]">No files in {activeFolder}</p>
            <p className="text-xs text-[#9CA3AF] mt-1">Upload files to this folder.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {folderFiles.map((f) => <LibraryFileCard key={f.id} file={f} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function LibraryFileCard({ file }: { file: LibraryFile }) {
  return (
    <div className="bg-white border border-[#E2E4EA] rounded-2xl overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 group">
      <div className="h-28 bg-gradient-to-br from-[#EEE9FF] to-[#F5F6FA] flex items-center justify-center overflow-hidden relative">
        {file.fileType === "image" && file.url ? (
          <img src={file.url} alt={file.name} className="w-full h-full object-contain p-2" />
        ) : (
          <div className="w-10 h-10 bg-white/80 rounded-xl flex items-center justify-center">
            <FileText className="w-5 h-5 text-[#6B4EFF]" />
          </div>
        )}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <a href={file.url} download={file.name} target="_blank" rel="noreferrer"
            className="w-7 h-7 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-[#EEE9FF] transition-colors">
            <Download className="w-3.5 h-3.5 text-[#6B4EFF]" />
          </a>
        </div>
      </div>
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-[#111827] truncate">{file.name}</p>
        <p className="text-[10px] text-[#9CA3AF] mt-0.5">{file.uploadedAt}</p>
      </div>
    </div>
  );
}
