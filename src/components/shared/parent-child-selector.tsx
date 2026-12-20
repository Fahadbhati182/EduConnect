"use client";

import * as React from "react";
import { Users } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";

export function useParentChildren() {
  const { user, selectedChildId, setSelectedChildId } = useAuth();
  const { db } = useAppData();

  const parent = db.parents.find((p) => p.id === (user?.linkedEntityId ?? "PAR-001"));
  const children = React.useMemo(
    () => db.students.filter((s) => (parent?.studentIds ?? ["STU-001"]).includes(s.id)),
    [db.students, parent]
  );

  const activeChild = children.find((c) => c.id === selectedChildId) ?? children[0];
  return { parent, children, activeChild, setSelectedChildId };
}

export function ParentChildSelector() {
  const { children, activeChild, setSelectedChildId } = useParentChildren();
  if (children.length <= 1) return null;

  return (
    <div className="flex items-center gap-2">
      <Users className="h-4 w-4 text-primary" />
      <Select value={activeChild?.id ?? ""} onValueChange={setSelectedChildId}>
        <SelectTrigger className="w-[210px] bg-card">
          <SelectValue placeholder="Select child" />
        </SelectTrigger>
        <SelectContent>
          {children.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name} ({c.course.split(" ")[0]})
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
