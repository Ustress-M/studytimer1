"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type Subject = {
  id: string;
  name: string;
  color: string;
};

const PRESET_COLORS = ["#0066cc", "#34c759", "#ff9500", "#af52de", "#ff2d55"];

type SubjectManagerProps = {
  subjects: Subject[];
  onChange: () => void;
};

export function SubjectManager({ subjects, onChange }: SubjectManagerProps) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");

  const createSubject = async () => {
    if (!name.trim()) return;
    const res = await fetch("/api/subjects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), color }),
    });
    if (!res.ok) {
      const data = await res.json();
      toast.error(data.error ?? "\uACFC\uBAA9 \uCD94\uAC00 \uC2E4\uD328");
      return;
    }
    setName("");
    toast.success("\uACFC\uBAA9\uC774 \uCD94\uAC00\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
    onChange();
  };

  const updateSubject = async (id: string) => {
    const res = await fetch(`/api/subjects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName.trim() }),
    });
    if (!res.ok) {
      toast.error("\uACFC\uBAA9 \uC218\uC815 \uC2E4\uD328");
      return;
    }
    setEditingId(null);
    toast.success("\uACFC\uBAA9\uC774 \uC218\uC815\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
    onChange();
  };

  const deleteSubject = async (id: string) => {
    const res = await fetch(`/api/subjects/${id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("\uACFC\uBAA9 \uC0AD\uC81C \uC2E4\uD328");
      return;
    }
    toast.success("\uACFC\uBAA9\uC774 \uC0AD\uC81C\uB418\uC5C8\uC2B5\uB2C8\uB2E4.");
    onChange();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{"\uACFC\uBAA9 \uAD00\uB9AC"}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <ul className="space-y-2">
          {subjects.map((s) => (
            <li
              key={s.id}
              className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2"
            >
              <span className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: s.color }}
                />
                {editingId === s.id ? (
                  <Input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="h-8 max-w-[140px]"
                  />
                ) : (
                  s.name
                )}
              </span>
              <div className="flex gap-1">
                {editingId === s.id ? (
                  <Button size="sm" onClick={() => void updateSubject(s.id)}>
                    {"\uC800\uC7A5"}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setEditingId(s.id);
                      setEditName(s.name);
                    }}
                  >
                    {"\uC218\uC815"}
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive"
                  onClick={() => void deleteSubject(s.id)}
                >
                  {"\uC0AD\uC81C"}
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <div className="space-y-3 border-t pt-4">
          <Label>{"\uC0C8 \uACFC\uBAA9"}</Label>
          <div className="flex gap-2">
            <Input
              placeholder={"\uC608: \uACFC\uD559"}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button onClick={() => void createSubject()}>{"\uCD94\uAC00"}</Button>
          </div>
          <div className="flex gap-2">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`h-8 w-8 rounded-full ring-2 ring-offset-2 ${
                  color === c ? "ring-primary" : "ring-transparent"
                }`}
                style={{ backgroundColor: c }}
                onClick={() => setColor(c)}
                aria-label={`\uC0C9\uC0C1 ${c}`}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
