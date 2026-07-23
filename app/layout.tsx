import type { Metadata } from "next";
import "../design-system/tokens.css";
import "../design-system/ui-kit.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jupiter Solution | Giải pháp công nghệ doanh nghiệp",
  description:
    "Jupiter Solution thiết kế phần mềm, kết nối dữ liệu, triển khai AI, cloud và hạ tầng cho doanh nghiệp.",
  icons: {
    icon: "/jupiter-logo.png",
    shortcut: "/jupiter-logo.png",
    apple: "/jupiter-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
