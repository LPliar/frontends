import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import PageLogin from "./pages/Login/login";
import PageRegister from "./pages/Register/register";
import Produtos from "./pages/Produto/produtos";
import Categorias from "./pages/Categoria";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        { }
        <Route
          path="/"
          element={
            <>
              <Header />
              <PageRegister />
              <Footer />
            </>
          }
        />

        <Route
          path="/login"
          element={
            <>
              <Header />
              <PageLogin />
              <Footer />
            </>
          }
        />

        <Route
          path="/register"
          element={
            <>
              <Header />
              <PageRegister />
              <Footer />
            </>
          }
        />

        { }
        <Route
          path="/produtos"
          element={<Produtos />}
        />
      <Route path="/categorias" element={<Categorias />}>

      </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;