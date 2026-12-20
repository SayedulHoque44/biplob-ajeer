import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Site chrome for the normal pages. /unavailable sits outside this group so it
// renders full-screen, without the header and footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
