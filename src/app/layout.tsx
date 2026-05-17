import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "暖爪宠物洗护 | 温柔专业的宠物护理门店",
  description: "暖爪宠物洗护提供猫狗洗护、美容造型、皮毛护理、幼宠适应洗等服务。上海静安区门店，10:00-20:00 营业。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
