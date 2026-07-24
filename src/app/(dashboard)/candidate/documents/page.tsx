"use client";

import { useState } from "react";
import {
  FileText,
  Upload,
  Download,
  Eye,
  Award,
  Briefcase,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
  FolderOpen,
  Search,
} from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

interface Document {
  id: string;
  name: string;
  type: "resume" | "certificate" | "offer-letter" | "file";
  fileName: string;
  fileSize: string;
  uploadDate: string;
  status: "verified" | "pending" | "expired";
  issuer?: string;
  issueDate?: string;
  expiryDate?: string;
}

const documents: Document[] = [
  {
    id: "1",
    name: "Current Resume",
    type: "resume",
    fileName: "sarah_chen_resume_v3.pdf",
    fileSize: "287 KB",
    uploadDate: "Jul 5, 2026",
    status: "verified",
  },
  {
    id: "2",
    name: "AWS Solutions Architect",
    type: "certificate",
    fileName: "aws_saa_certificate.pdf",
    fileSize: "156 KB",
    uploadDate: "Aug 12, 2023",
    status: "verified",
    issuer: "Amazon Web Services",
    issueDate: "Aug 2023",
    expiryDate: "Aug 2026",
  },
  {
    id: "3",
    name: "Google Cloud Developer",
    type: "certificate",
    fileName: "gcp_cloud_dev_cert.pdf",
    fileSize: "142 KB",
    uploadDate: "May 20, 2022",
    status: "verified",
    issuer: "Google Cloud",
    issueDate: "May 2022",
    expiryDate: "May 2024",
  },
  {
    id: "4",
    name: "CKAD Certification",
    type: "certificate",
    fileName: "ckad_cert_2021.pdf",
    fileSize: "98 KB",
    uploadDate: "Nov 8, 2021",
    status: "verified",
    issuer: "The Linux Foundation",
    issueDate: "Nov 2021",
    expiryDate: "Nov 2024",
  },
  {
    id: "5",
    name: "Offer Letter - Cloudscale Inc.",
    type: "offer-letter",
    fileName: "cloudscale_offer_letter.pdf",
    fileSize: "210 KB",
    uploadDate: "Dec 15, 2021",
    status: "verified",
    issuer: "Cloudscale Inc.",
    issueDate: "Dec 2021",
  },
  {
    id: "6",
    name: "Offer Letter - DataVerse",
    type: "offer-letter",
    fileName: "dataverse_offer_letter.pdf",
    fileSize: "185 KB",
    uploadDate: "Feb 28, 2019",
    status: "verified",
    issuer: "DataVerse",
    issueDate: "Feb 2019",
  },
  {
    id: "7",
    name: "Project Portfolio",
    type: "file",
    fileName: "sarah_chen_portfolio_2026.pdf",
    fileSize: "1.2 MB",
    uploadDate: "Jun 20, 2026",
    status: "pending",
  },
  {
    id: "8",
    name: "Reference Letter",
    type: "file",
    fileName: "reference_letter_james_w.pdf",
    fileSize: "89 KB",
    uploadDate: "Jul 1, 2026",
    status: "pending",
  },
];

const documentTypeConfig: Record<
  Document["type"],
  { label: string; icon: typeof FileText; color: string }
> = {
  resume: { label: "Resume", icon: FileText, color: "text-primary" },
  certificate: { label: "Certificate", icon: Award, color: "text-violet" },
  "offer-letter": { label: "Offer Letter", icon: Briefcase, color: "text-cyan" },
  file: { label: "File", icon: FolderOpen, color: "text-muted-foreground" },
};

const statusConfig: Record<
  Document["status"],
  { label: string; color: string; icon: typeof CheckCircle }
> = {
  verified: { label: "Verified", color: "text-success", icon: CheckCircle },
  pending: { label: "Pending", color: "text-warning", icon: Clock },
  expired: { label: "Expired", color: "text-error", icon: AlertCircle },
};

const tabs = [
  { id: "all", label: "All Documents" },
  { id: "resume", label: "Resumes" },
  { id: "certificate", label: "Certificates" },
  { id: "offer-letter", label: "Offer Letters" },
  { id: "file", label: "Uploaded Files" },
] as const;

export default function CandidateDocumentsPage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [detailDoc, setDetailDoc] = useState<Document | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const filtered = documents.filter((doc) => {
    const matchesType = activeTab === "all" || doc.type === activeTab;
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.fileName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const counts = {
    all: documents.length,
    resume: documents.filter((d) => d.type === "resume").length,
    certificate: documents.filter((d) => d.type === "certificate").length,
    "offer-letter": documents.filter((d) => d.type === "offer-letter").length,
    file: documents.filter((d) => d.type === "file").length,
  };

  return (
    <div className="space-y-4 md:space-y-6 overflow-x-hidden">
      <PageHeader
        title="Documents"
        description="Manage your resumes, certificates, offer letters, and other uploaded files."
        action={
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex min-h-11 sm:min-h-0">
              <Download className="mr-1.5 size-3.5" />
              Download All
            </Button>
            <Button size="sm" className="w-full min-h-11 sm:w-auto sm:min-h-0">
              <Upload className="mr-1.5 size-3.5" />
              Upload Document
            </Button>
          </div>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:size-10">
              <FileText className="size-4 text-primary sm:size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold text-foreground sm:text-2xl">{documents.length}</p>
              <p className="text-[10px] text-muted-foreground sm:text-xs">Total Documents</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-success/10 sm:size-10">
              <CheckCircle className="size-4 text-success sm:size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold text-foreground sm:text-2xl">
                {documents.filter((d) => d.status === "verified").length}
              </p>
              <p className="text-[10px] text-muted-foreground sm:text-xs">Verified</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-warning/10 sm:size-10">
              <Clock className="size-4 text-warning sm:size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold text-foreground sm:text-2xl">
                {documents.filter((d) => d.status === "pending").length}
              </p>
              <p className="text-[10px] text-muted-foreground sm:text-xs">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-3 sm:gap-4 sm:p-4">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet/10 sm:size-10">
              <Award className="size-4 text-violet sm:size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold text-foreground sm:text-2xl">
                {documents.filter((d) => d.type === "certificate").length}
              </p>
              <p className="text-[10px] text-muted-foreground sm:text-xs">Certificates</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs + Search */}
      <Card>
        <CardContent className="p-3 sm:p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-1 overflow-x-auto no-scrollbar md:flex-wrap">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors min-h-11 md:min-h-0 ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {tab.label}
                  <Badge variant="secondary" className="ml-0.5 text-[10px]">
                    {counts[tab.id]}
                  </Badge>
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search documents..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 min-h-11 md:min-h-0"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Zone */}
      <Card>
        <CardContent className="p-3 sm:p-4 md:p-6">
          <div
            className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-4 text-center transition-colors sm:p-6 md:p-8 ${
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-muted-foreground/50"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
          >
            <Upload className="mb-2 size-7 text-muted-foreground sm:mb-3 sm:size-8 md:size-10" />
            <p className="mb-1 text-xs font-medium text-foreground sm:text-sm">
              Drag and drop files here
            </p>
            <p className="mb-3 text-[10px] text-muted-foreground sm:text-xs">
              PDF, DOC, DOCX, JPG, or PNG (max 10MB)
            </p>
            <Button variant="outline" size="sm" className="min-h-11 md:min-h-0">
              <Upload className="mr-1.5 size-3.5" />
              Browse Files
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Documents</CardTitle>
          <CardDescription>
            {filtered.length} document{filtered.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center sm:py-12">
              <FolderOpen className="mb-4 size-10 text-muted-foreground/50" />
              <p className="text-sm font-medium text-foreground">No documents found</p>
              <p className="text-xs text-muted-foreground">
                Try adjusting your search or upload a new document.
              </p>
            </div>
          ) : (
            <div className="space-y-2 sm:space-y-3">
              {filtered.map((doc) => {
                const typeConf = documentTypeConfig[doc.type];
                const statusConf = statusConfig[doc.status];
                const TypeIcon = typeConf.icon;
                const StatusIcon = statusConf.icon;

                return (
                  <div
                    key={doc.id}
                    className="flex flex-col gap-2 rounded-lg border border-border p-3 transition-colors hover:bg-muted/30 sm:flex-row sm:items-center sm:gap-3 sm:p-4"
                  >
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:size-10">
                        <TypeIcon className={`size-4 ${typeConf.color} sm:size-5`} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-sm font-medium text-foreground">{doc.name}</p>
                          <Badge variant="secondary" className="shrink-0 text-[10px]">
                            {typeConf.label}
                          </Badge>
                        </div>
                        <p className="truncate text-xs text-muted-foreground">
                          {doc.fileName} · {doc.fileSize} · Uploaded {doc.uploadDate}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 pl-11 sm:justify-start sm:pl-0">
                      <div className={`flex items-center gap-1 ${statusConf.color}`}>
                        <StatusIcon className="size-3.5" />
                        <span className="text-xs font-medium">{statusConf.label}</span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => setDetailDoc(doc)}
                          className="min-h-11 min-w-11 md:min-h-0 md:min-w-0"
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" className="min-h-11 min-w-11 md:min-h-0 md:min-w-0">
                          <Download className="size-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" className="min-h-11 min-w-11 text-muted-foreground hover:text-error md:min-h-0 md:min-w-0">
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Document Detail Dialog */}
      <Dialog open={!!detailDoc} onOpenChange={() => setDetailDoc(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>{detailDoc?.name}</DialogTitle>
            <DialogDescription>{detailDoc?.fileName}</DialogDescription>
          </DialogHeader>

          {detailDoc && (
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 rounded-lg border border-border p-3 sm:gap-4 sm:p-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:size-12">
                  {(() => {
                    const Icon = documentTypeConfig[detailDoc.type].icon;
                    return (
                      <Icon
                        className={`size-5 ${documentTypeConfig[detailDoc.type].color} sm:size-6`}
                      />
                    );
                  })()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {detailDoc.fileName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {detailDoc.fileSize}
                  </p>
                </div>
                <Badge variant={detailDoc.status === "verified" ? "default" : "secondary"} className="shrink-0">
                  {statusConfig[detailDoc.status].label}
                </Badge>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">Type</p>
                  <p className="text-sm text-foreground">
                    {documentTypeConfig[detailDoc.type].label}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-muted-foreground">
                    Uploaded
                  </p>
                  <p className="text-sm text-foreground">{detailDoc.uploadDate}</p>
                </div>
                {detailDoc.issuer && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">Issuer</p>
                    <p className="text-sm text-foreground">{detailDoc.issuer}</p>
                  </div>
                )}
                {detailDoc.issueDate && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">
                      Issue Date
                    </p>
                    <p className="text-sm text-foreground">{detailDoc.issueDate}</p>
                  </div>
                )}
                {detailDoc.expiryDate && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">
                      Expiry Date
                    </p>
                    <p className="text-sm text-foreground">{detailDoc.expiryDate}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" size="sm" className="w-full min-h-11 sm:w-auto md:min-h-0">
              <Download className="mr-1.5 size-3.5" />
              Download
            </Button>
            <DialogClose render={<Button variant="outline" size="sm" className="w-full min-h-11 sm:w-auto md:min-h-0" />}>
              Close
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
