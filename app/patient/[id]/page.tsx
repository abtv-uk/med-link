// app/patient/[id]/page.tsx
import { Suspense } from "react";
import PatientDetailClient from "./PatientDetailClient";

// Static export can't pre-render arbitrary patient IDs (they're created at
// runtime), so we pre-render a single placeholder shell and let the client
// component fetch the real record for whatever ID is in the URL.
export function generateStaticParams() {
  return [{ id: "placeholder" }];
}

export const dynamicParams = false;

export default function PatientDetailPage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <PatientDetailClient />
    </Suspense>
  );
}
