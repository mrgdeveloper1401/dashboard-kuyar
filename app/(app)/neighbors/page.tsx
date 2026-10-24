// app/(app)/neighbors/page.tsx
"use client";

import { Users, Search, Filter, UserPlus } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export default function NeighborsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink-900 flex items-center gap-2">
            <Users className="size-6 text-brand-600" />
            همسایه‌ها
          </h1>
          <p className="text-sm text-ink-500 mt-1">
            با همسایه‌های ساختمان و محله خود آشنا شوید
          </p>
        </div>
        <Button>
          <UserPlus className="size-4" />
          دعوت همسایه
        </Button>
      </div>

      <Card>
        <CardContent className="py-16 text-center">
          <div className="mx-auto size-20 rounded-full bg-brand-50 text-brand-600 grid place-items-center mb-4">
            <Users className="size-10" />
          </div>
          <h2 className="text-xl font-bold text-ink-900 mb-2">
            به‌زودی...
          </h2>
          <p className="text-sm text-ink-500 max-w-md mx-auto leading-relaxed">
            بخش همسایه‌ها در حال توسعه است. به‌زودی می‌تونید همسایه‌های
            خودتون رو بشناسید، با هم گفتگو کنید و در فعالیت‌های محله شرکت
            کنید.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}