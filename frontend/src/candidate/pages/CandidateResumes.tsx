import { useRef, useState } from "react";
import {
  Upload,
  FileText,
  FilePlus2,
  File,
  MoreVertical,
  CheckCircle2,
  Eye,
  Download,
  Trash2,
  Info,
  Phone,
  Mail,
  MapPin,
  Link as LinkIcon,
  X,
  Check,
  AlertCircle,
} from "lucide-react";

interface Resume {
  id: number;
  name: string;
  file: File;
  uploadDate: string;
  size: string;
  status: "Active" | "Inactive";
}

export default function CandidateResumes() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [resumes, setResumes] = useState<Resume[]>([]);
  const [selectedResume, setSelectedResume] = useState<number | null>(null);
  const [menuId, setMenuId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const activeResume = resumes.find(
    (resume) => resume.status === "Active"
  );

  const previewResume =
    resumes.find((resume) => resume.id === selectedResume) ||
    activeResume;

  const formatFileSize = (bytes: number) => {
    return `${(bytes / 1024).toFixed(0)} KB`;
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setMessage("");

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PDF, DOC or DOCX file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      event.target.value = "";
      return;
    }

    const newResume: Resume = {
      id: Date.now(),
      name: file.name,
      file,
      uploadDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      size: formatFileSize(file.size),
      status: resumes.length === 0 ? "Active" : "Inactive",
    };

    setResumes((prev) => [...prev, newResume]);

    if (resumes.length === 0) {
      setSelectedResume(newResume.id);
    }

    setMessage("Resume uploaded successfully!");

    event.target.value = "";
  };

  const setActiveResume = (id: number) => {
    setResumes((prev) =>
      prev.map((resume) => ({
        ...resume,
        status: resume.id === id ? "Active" : "Inactive",
      }))
    );

    setSelectedResume(id);
    setMenuId(null);
    setMessage("Active resume updated successfully!");
  };

  const deleteResume = (id: number) => {
    const remaining = resumes.filter((resume) => resume.id !== id);

    setResumes(
      remaining.map((resume, index) => ({
        ...resume,
        status:
          remaining.every((item) => item.status === "Inactive") && index === 0
            ? "Active"
            : resume.status,
      }))
    );

    if (selectedResume === id) {
      setSelectedResume(
        remaining.find((resume) => resume.status === "Active")?.id ??
          remaining[0]?.id ??
          null
      );
    }

    setMenuId(null);
    setMessage("Resume deleted successfully!");
  };

  const downloadResume = (resume: Resume) => {
    const url = URL.createObjectURL(resume.file);
    const link = document.createElement("a");

    link.href = url;
    link.download = resume.name;
    link.click();

    URL.revokeObjectURL(url);
    setMenuId(null);
  };

  const inputFile = () => {
    fileInputRef.current?.click();
  };

  const showPreview = (resume: Resume) => {
    setSelectedResume(resume.id);
    setMenuId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">

      {/* Page Header */}
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-gray-900">
          My Resume
        </h1>

        <p className="mt-2 text-sm text-gray-500 md:text-base">
          Create, upload and manage your resume to apply for job opportunities.
        </p>
      </div>

      {/* Success Message */}
      {message && (
        <div className="mb-5 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
          <span className="flex items-center gap-2">
            <CheckCircle2 size={18} />
            {message}
          </span>

          <button onClick={() => setMessage("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-5 flex items-center justify-between rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
          <span className="flex items-center gap-2">
            <AlertCircle size={18} />
            {error}
          </span>

          <button onClick={() => setError("")}>
            <X size={17} />
          </button>
        </div>
      )}

      {/* Upload Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={handleUpload}
      />

      {/* Top Section */}
      <div className="mb-6 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1fr]">

        {/* Resume Banner */}
        <div className="relative flex min-h-[190px] items-center overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-50 to-green-100 p-7">
          <div className="relative z-10 max-w-md">
            <h2 className="text-2xl font-bold text-emerald-950">
              Build a Professional Resume
            </h2>

            <p className="mt-3 text-sm leading-6 text-emerald-900">
              Create a well-structured, ATS-friendly resume or upload your
              existing one.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 size={18} />
              Make your profile stand out!
            </div>
          </div>

          <div className="absolute -right-5 -top-10 h-48 w-48 rounded-full bg-emerald-200/50" />

          <div className="absolute bottom-5 right-10 hidden rotate-6 rounded-2xl bg-white p-5 shadow-lg md:block">
            <FileText size={75} className="text-emerald-600" />

            <div className="mt-3 space-y-2">
              <div className="h-2 w-20 rounded bg-emerald-200" />
              <div className="h-2 w-16 rounded bg-emerald-100" />
              <div className="h-2 w-24 rounded bg-emerald-200" />
            </div>
          </div>
        </div>

        {/* Upload and Create Actions */}
        <div className="flex flex-col justify-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row">

          <button
            onClick={inputFile}
            className="flex flex-1 items-center gap-4 rounded-xl bg-emerald-800 p-5 text-left text-white transition hover:bg-emerald-900"
          >
            <Upload size={35} />

            <div>
              <h3 className="font-bold">Upload Resume</h3>
              <p className="mt-1 text-xs text-emerald-100">
                PDF, DOC, or DOCX (Max 5 MB)
              </p>
            </div>
          </button>

          <button
            onClick={() =>
              setMessage("Online resume builder will be available soon.")
            }
            className="flex flex-1 items-center gap-4 rounded-xl border border-gray-200 p-5 text-left transition hover:border-emerald-500 hover:bg-emerald-50"
          >
            <FilePlus2 size={35} className="text-emerald-800" />

            <div>
              <h3 className="font-bold text-gray-900">Create Resume</h3>
              <p className="mt-1 text-xs text-gray-500">
                Build a new resume online
              </p>
            </div>
          </button>

        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-6 2xl:grid-cols-[1.2fr_0.9fr]">

        {/* My Resumes */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-gray-100 p-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                My Resumes
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {resumes.length} resume(s) uploaded
              </p>
            </div>

            <button
              onClick={inputFile}
              className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
            >
              <PlusIcon />
              Upload
            </button>
          </div>

          <div className="space-y-3 p-4 md:p-5">

            {resumes.map((resume) => (
              <div
                key={resume.id}
                className={`relative flex flex-col gap-3 rounded-xl border p-4 transition sm:flex-row sm:items-center sm:justify-between ${
                  selectedResume === resume.id
                    ? "border-emerald-300 bg-emerald-50"
                    : "border-gray-100 hover:border-emerald-200 hover:bg-gray-50"
                }`}
              >

                <div className="flex min-w-0 items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-red-50">
                    <File
                      size={27}
                      className="text-red-500"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-gray-900">
                      {resume.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      Uploaded on {resume.uploadDate}
                      <span className="mx-2">•</span>
                      {resume.size}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      resume.status === "Active"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {resume.status === "Active" && (
                      <CheckCircle2
                        size={13}
                        className="mr-1 inline"
                      />
                    )}
                    {resume.status}
                  </span>

                  <button
                    onClick={() =>
                      setMenuId(menuId === resume.id ? null : resume.id)
                    }
                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-200"
                  >
                    <MoreVertical size={19} />
                  </button>

                </div>

                {/* Dropdown Menu */}
                {menuId === resume.id && (
                  <div className="absolute right-4 top-14 z-20 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">

                    <button
                      onClick={() => showPreview(resume)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-emerald-50"
                    >
                      <Eye size={16} />
                      Preview
                    </button>

                    <button
                      onClick={() => setActiveResume(resume.id)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-emerald-50"
                    >
                      <Check size={16} />
                      Set as Active
                    </button>

                    <button
                      onClick={() => downloadResume(resume)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-emerald-50"
                    >
                      <Download size={16} />
                      Download
                    </button>

                    <button
                      onClick={() => deleteResume(resume.id)}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>

                  </div>
                )}

              </div>
            ))}

            {resumes.length === 0 && (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 px-5 py-12 text-center">
                <FileText size={45} className="text-emerald-600" />

                <h3 className="mt-4 font-semibold text-gray-800">
                  No resumes uploaded yet
                </h3>

                <p className="mt-2 max-w-sm text-sm text-gray-500">
                  Upload your resume to get started with AI-powered resume
                  analysis and job applications.
                </p>

                <button
                  onClick={inputFile}
                  className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  Upload Your Resume
                </button>
              </div>
            )}

          </div>

          {/* Resume Tips */}
          <div className="m-4 rounded-xl bg-emerald-50 p-5 md:m-5">
            <div className="flex items-center gap-3">
              <Info size={23} className="text-emerald-800" />

              <h3 className="font-bold text-emerald-950">
                Tips for a better resume
              </h3>
            </div>

            <ul className="mt-3 list-disc space-y-2 pl-9 text-sm text-gray-600">
              <li>Use a clear and professional format.</li>
              <li>
                Include your relevant skills, experience and education.
              </li>
              <li>
                Keep it concise (1–2 pages) and use PDF or DOCX format.
              </li>
              <li>
                Update your resume regularly.
              </li>
            </ul>
          </div>

        </div>

        {/* Resume Preview */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Resume Preview
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  {previewResume
                    ? previewResume.name
                    : "Your resume preview will appear here"}
                </p>
              </div>

              {previewResume && (
                <button
                  onClick={() => downloadResume(previewResume)}
                  className="rounded-lg bg-emerald-50 p-2.5 text-emerald-700 hover:bg-emerald-100"
                  title="Download resume"
                >
                  <Download size={19} />
                </button>
              )}
            </div>
          </div>

          {previewResume ? (
            <div className="p-4">
              {previewResume.file.type === "application/pdf" ? (
                <iframe
                  title="Resume PDF Preview"
                  src={URL.createObjectURL(previewResume.file)}
                  className="h-[650px] w-full rounded-lg border border-gray-200"
                />
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl bg-gray-50 p-10 text-center">
                  <FileText size={60} className="text-emerald-600" />

                  <h3 className="mt-4 font-semibold text-gray-800">
                    {previewResume.name}
                  </h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Browser preview is available for PDF files.
                    Download this document to view it.
                  </p>

                  <button
                    onClick={() => downloadResume(previewResume)}
                    className="mt-5 flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                  >
                    <Download size={17} />
                    Download Resume
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex min-h-[400px] flex-col items-center justify-center p-8 text-center">
              <div className="rounded-full bg-emerald-50 p-6">
                <FileText size={55} className="text-emerald-600" />
              </div>

              <h3 className="mt-5 text-lg font-bold text-gray-800">
                No Resume Selected
              </h3>

              <p className="mt-2 max-w-xs text-sm text-gray-500">
                Upload a resume and select it from the list to see its preview.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function PlusIcon() {
  return <FilePlus2 size={16} />;
}
