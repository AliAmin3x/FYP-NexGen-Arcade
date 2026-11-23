import Navbar from "./Navbar";
import Footer from "./Footer";

/** Navbar + footer wrapper used by store pages. */
export default function SiteShell({ children, bleed = false }) {
  return (
    <>
      <Navbar />
      <main className={bleed ? "-mt-16" : "container-page pt-8"}>{children}</main>
      <Footer />
    </>
  );
}
