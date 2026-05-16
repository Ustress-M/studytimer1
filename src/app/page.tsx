import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <header className="border-b border-black/5 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <span className="text-lg font-semibold text-[#0066cc]">
            {"\uC5F4\uD488\uD0C0"}
          </span>
          <div className="flex gap-2">
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              {"\uB85C\uADF8\uC778"}
            </Link>
            <Link
              href="/register"
              className={cn(
                buttonVariants(),
                "rounded-full bg-[#0066cc] hover:bg-[#0071e3]",
              )}
            >
              {"\uC2DC\uC791\uD558\uAE30"}
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-[#1d1d1f] sm:text-5xl">
          {"\uC624\uB298\uB3C4, \uC5F4\uC815\uD788\uACE0 \uD488\uC9C8\uD558\uAC8C"}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-[#6e6e73]">
          {
            "\uACF5\uBD80 \uC2DC\uAC04\uC744 \uCE21\uC815\uD558\uACE0 \uACFC\uBAA9\uBCC4\uB85C \uAE30\uB85D\uD558\uC138\uC694. \uC2A4\uD1B1\uC6CC\uCE58\uC640 \uCE74\uC6B4\uD2B8\uB2E4\uC6B4, \uBAA9\uD45C \uB2EC\uC131\uB960\uAE4C\uC9C0 \uD55C\uBC88\uC5D0."
          }
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: "lg" }),
              "rounded-full bg-[#0066cc] px-8 hover:bg-[#0071e3]",
            )}
          >
            {"\uBB34\uB8CC\uB85C \uC2DC\uC791"}
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "rounded-full px-8",
            )}
          >
            {"\uC774\uBBF8 \uACC4\uC815\uC774 \uC788\uC5B4\uC694"}
          </Link>
        </div>

        <div className="mt-20 grid gap-6 text-left sm:grid-cols-3">
          {[
            {
              title: "\uACFC\uBAA9\uBCC4 \uCE21\uC815",
              desc: "\uC218\uD559, \uC601\uC5B4 \uB4F1 \uACFC\uBAA9\uBCC4\uB85C \uC2DC\uAC04\uC744 \uB098\uB214\uC5B4 \uBCF4\uC138\uC694.",
            },
            {
              title: "\uBAA9\uD45C \uB2EC\uC131",
              desc: "\uD558\uB8E8 \uBAA9\uD45C \uC2DC\uAC04\uC744 \uC124\uC815\uD558\uACE0 \uB2EC\uC131\uB960\uC744 \uD655\uC778\uD558\uC138\uC694.",
            },
            {
              title: "\uD1B5\uACC4 \uD655\uC778",
              desc: "\uC624\uB298, \uC774\uBC88 \uC8FC, \uC774\uBC88 \uB2EC \uACF5\uBD80 \uD328\uD134\uC744 \uCC28\uD2B8\uB85C \uBD84\uC11D\uD558\uC138\uC694.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <h3 className="font-semibold text-[#1d1d1f]">{item.title}</h3>
              <p className="mt-2 text-sm text-[#6e6e73]">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
