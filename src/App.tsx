import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { routes } from "./Utils/Consts";
import Login from "./Components/Login";
import Layout from "./Components/Layout";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={""} element={<Login />} />

        <Route element={<Layout />}>
          {routes.map((route) => {
            return <Route path={route.path} element={route.element} />;
          })}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
