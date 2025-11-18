import "../globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { getCurrentUser } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await getCurrentUser();

  const isLoggedIn = !!user;
  const userEmail = user?.email;
  const isAdministrator = userEmail === "lucaesposito95@outlook.com";

  return (
    <>
      <Navbar
        isAdministrator={isAdministrator}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
      />
      {children}
      <Footer />
    </>
  );
}

