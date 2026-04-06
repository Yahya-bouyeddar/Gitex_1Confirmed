"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  search?: string;
  status?: string;
  priority?: string;
};

export function ExportCsvButton({ search, status, priority }: Props) {
  function download() {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (status) params.set("status", status);
    if (priority) params.set("priority", priority);
    const q = params.toString();
    window.location.href = `/api/export/leads${q ? `?${q}` : ""}`;
  }

  return (
    <Button type="button" variant="outline" size="sm" onClick={download}>
      <Download className="h-4 w-4" />
      Export CSV
    </Button>
  );
}
