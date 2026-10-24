// app/(app)/messages/page.tsx
"use client";

import { MessageCircle, Send } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import {
  Card,
  CardContent,
} from "@/app/components/ui/card";

export default function MessagesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink-900 flex items-center gap-2">
          <MessageCircle className="size-6 text-brand-600" />
          پیام‌ها
        </h1>
        <p className="text-sm text-ink-500 mt-1">
          گفتگو با همسایه‌ها و مدیر ساختمان
        </p>
      </div>

      <Card>
        <CardContent className="py-20 text-center">
          <div className="mx-auto size-20 rounded-full bg-brand-50 text-brand-600 grid place-items-center mb-4">
            <MessageCircle className="size-10" />
          </div>
          <h2 className="text-xl font-bold text-ink-900 mb-2">
            هیچ پیامی نداری
          </h2>
          <p className="text-sm text-ink-500 max-w-md mx-auto mb-6 leading-relaxed">
            به‌زودی می‌تونی با همسایه‌ها گفتگو کنی، از مدیر ساختمان سوال
            بپرسی و اطلاعیه‌ها رو ببینی.
          </p>
          <Button variant="outline">
            <Send className="size-4" />
            ارسال اولین پیام (به‌زودی)
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}