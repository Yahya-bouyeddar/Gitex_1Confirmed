"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AdminTopBar({ userEmail }: { userEmail: string }) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card/30 px-4 md:px-8">
      <span className="truncate text-sm text-muted-foreground">{userEmail}</span>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="gap-2 text-muted-foreground"
        onClick={() => signOut({ callbackUrl: "/admin/login" })}
      >
        <LogOut className="h-4 w-4" />
        Déconnexion
      </Button>
    </header>
  );
}
