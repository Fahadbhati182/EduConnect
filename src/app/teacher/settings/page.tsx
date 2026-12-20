"use client";

import * as React from "react";
import { PageHeader } from "@/components/shared/page-header";
import { ThemeSettingsPanel } from "@/components/theme/ThemeSettingsPanel";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/auth-context";
import { ROLE_LABELS } from "@/lib/constants";

export default function TeacherSettingsPage() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & Appearance"
        description="Personalize your faculty workspace theme and view your account details."
      />
      <ThemeSettingsPanel />
      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Signed-in faculty profile details.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <p className="text-muted-foreground">Name</p>
            <p className="mt-0.5 font-medium text-foreground">{user?.name}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Email</p>
            <p className="mt-0.5 font-medium text-foreground">{user?.email}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Role</p>
            <p className="mt-0.5 font-medium text-foreground">{user ? ROLE_LABELS[user.role] : "—"}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
