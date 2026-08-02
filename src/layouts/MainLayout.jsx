import Footer from "../components/Footer/Footer.jsx";
import Header from "../components/Header/Header.jsx";

function MainLayout({ children }) {
  return (
    <>
      <Header />

      <main>{children}</main>

      <Footer />
    </>
  );
}

export default MainLayout;