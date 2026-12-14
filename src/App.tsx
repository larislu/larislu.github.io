import React, { lazy, Suspense } from "react";
import {
  BrowserRouter,
  HashRouter,
  Route,
  Routes,
  Router,
  Navigate,
  useSearchParams,
} from "react-router-dom";
import Home from "./pages/Home";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import NavBar from "./components/NavBar";
import Sandbox from "./pages/sandbox/Sandbox";

function App() {
  const [searchParams] = useSearchParams();

  // https://stackoverflow.com/questions/56981230/how-to-redirect-old-react-router-hashrouter-with-the-to-browserrouter

  const renderPage = () => {
    const page = searchParams.get("page");

    if (window.location.hash.startsWith("#/")) {
      const hashPath = window.location.hash.slice(2); // remove "#/"
      window.location.replace(`/?page=${hashPath}`);
    }

    switch (page) {
      case "home":
        return <Home />;
      case "resume":
        return <Resume />;
      case "projects":
        return <Projects />;
      case "artwork":
        // The old Artwork page is now the sandbox's Art Gallery tool.
        return <Navigate to="/?page=sandbox&tool=art-gallery" replace />;
      case "sandbox":
        return <Sandbox />;
      default:
        return <Home />;
    }
  };

  return (
    <div>
      <NavBar />
      {renderPage()}
    </div>
  );
}

export default App;
