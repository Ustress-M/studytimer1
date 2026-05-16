"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      toast.error("\uC774\uBA54\uC77C \uB610\uB294 \uBE44\uBC00\uBC88\uD638\uAC00 \uC62C\uBC14\uB974\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.");
      return;
    }

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f5f5f7] px-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{"\uC5F4\uD488\uD0C0"}</CardTitle>
          <CardDescription>{"\uB85C\uADF8\uC778\uD558\uACE0 \uACF5\uBD80\uB97C \uC2DC\uC791\uD558\uC138\uC694"}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{"\uC774\uBA54\uC77C"}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{"\uBE44\uBC00\uBC88\uD638"}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
            <Button
              type="submit"
              className="w-full rounded-full bg-[#0066cc] hover:bg-[#0071e3]"
              disabled={loading}
            >
              {loading ? "\uB85C\uADF8\uC778 \uC911\u2026" : "\uB85C\uADF8\uC778"}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            {"\uACC4\uC815\uC774 \uC5C6\uC73C\uC2E0\uAC00\uC694? "}
            <Link href="/register" className="text-[#0066cc] hover:underline">
              {"\uD68C\uC6D0\uAC00\uC785"}
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
