import { Route, Routes } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop/ScrollToTop.jsx";

import MainLayout from "./layouts/MainLayout.jsx";

import ArticlePage from "./pages/Article/ArticlePage.jsx";
import ArticlesPage from "./pages/Articles/ArticlesPage.jsx";
import HomePage from "./pages/Home/HomePage.jsx";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/articles"
            element={<ArticlesPage />}
          />

          <Route
            path="/articles/:slug"
            element={<ArticlePage />}
          />
        </Route>
      </Routes>
    </>
  );
}

export default App;