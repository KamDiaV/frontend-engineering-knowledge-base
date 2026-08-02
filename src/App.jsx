import { Route, Routes } from "react-router-dom";

import MainLayout from "./layouts/MainLayout.jsx";
import ArticlePage from "./pages/Article/ArticlePage.jsx";
import HomePage from "./pages/Home/HomePage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/articles/:slug" element={<ArticlePage />} />
      </Route>
    </Routes>
  );
}

export default App;