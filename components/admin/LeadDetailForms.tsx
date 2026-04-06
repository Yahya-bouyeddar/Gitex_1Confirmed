"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { addLeadNote, updateLeadFields } from "@/features/leads/adminActions";
import type { LeadPriority, LeadStatus } from "@/lib/generated/prisma/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Lead = {
  id: string;
  status: LeadStatus;
  priority: LeadPriority;
  notesInternal: string | null;
};

export function LeadDetailForms({ lead }: { lead: Lead }) {
  const router = useRouter();
  const [status, setStatus] = useState(lead.status);
  const [priority, setPriority] = useState(lead.priority);
  const [notesInternal, setNotesInternal] = useState(lead.notesInternal ?? "");
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function saveLead() {
    setMsg(null);
    startTransition(async () => {
      const res = await updateLeadFields({
        id: lead.id,
        status: status as LeadStatus,
        priority: priority as LeadPriority,
        notesInternal,
      });
      setMsg(res.ok ? "Enregistré." : res.error);
      if (res.ok) router.refresh();
    });
  }

  function submitNote() {
    setMsg(null);
    startTransition(async () => {
      const res = await addLeadNote(lead.id, note);
      setMsg(res.ok ? "Note ajoutée." : res.error);
      if (res.ok) {
        setNote("");
        router.refresh();
      }
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="border-border bg-card/40">
        <CardHeader>
          <CardTitle className="text-lg">Statut & priorité</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Statut</Label>
            <select
              className="flex h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
              value={status}
              onChange={(e) => setStatus(e.target.value as LeadStatus)}
            >
              <option value="NEW">NEW</option>
              <option value="QUALIFIED">QUALIFIED</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="CLOSED_WON">CLOSED_WON</option>
              <option value="CLOSED_LOST">CLOSED_LOST</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Priorité</Label>
            <select
              className="flex h-11 w-full rounded-lg border border-input bg-card px-3 text-sm"
              value={priority}
              onChange={(e) => setPriority(e.target.value as LeadPriority)}
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="VIP">VIP</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Notes internes</Label>
            <Textarea
              value={notesInternal}
              onChange={(e) => setNotesInternal(e.target.value)}
              rows={4}
            />
          </div>
          <Button type="button" onClick={saveLead} disabled={pending}>
            Enregistrer
          </Button>
        </CardContent>
      </Card>
      <Card className="border-border bg-card/40">
        <CardHeader>
          <CardTitle className="text-lg">Nouvelle note</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Compte-rendu d’appel, next step…"
            rows={5}
          />
          <Button type="button" onClick={submitNote} disabled={pending}>
            Ajouter la note
          </Button>
          {msg ? <p className="text-sm text-muted-foreground">{msg}</p> : null}
        </CardContent>
      </Card>
    </div>
  );
}
