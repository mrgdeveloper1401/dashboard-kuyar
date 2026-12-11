// app/(auth)/verify/page.tsx (Server Component)
import { VerifyForm } from "./verify-form";

export const metadata = {
  title: "احراز هویت | کوی یار",
  description: "احراز هویت با کد ملی",
};

export default function VerifyPage() {
  return <VerifyForm />;
}
