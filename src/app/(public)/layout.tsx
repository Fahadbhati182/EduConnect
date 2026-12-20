import { PublicNavbar } from "@/components/public/PublicNavbar";
import { PublicFooter } from "@/components/public/PublicFooter";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      data-theme="ember-orange"
      data-mode="light"
      className="min-h-screen flex flex-col bg-[#FAF7F3] text-[#282521]"
      style={{ colorScheme: "light" }}
    >
      <PublicNavbar />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </div>
  );
}
