"use client";
import { useEffect, useState } from "react";

export default function Footer() {
  // Initial value comes from the build/server render; the client corrects it from the system date.
  const [year, setYear] = useState(() => new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);
  return (
    <footer className="footer">
      <p dir="ltr" suppressHydrationWarning>© {year} Rasmi Media. All Rights Reserved.</p>
      <p>رسانه رسمی | پوشش اخبار ایران و جهان</p>
    </footer>
  );
}
