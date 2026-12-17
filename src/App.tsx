import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Analytics } from "./components/Analytics";
import { Layout } from "./components/Layout";
import { CartProvider } from "./lib/cart";
import { RadioProvider } from "./lib/radio";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Dates } from "./pages/Dates";
import { Home } from "./pages/Home";
import { News } from "./pages/News";
import { NotFound } from "./pages/NotFound";
import { Product } from "./pages/Product";
import { ReleaseDetail } from "./pages/ReleaseDetail";
import { Releases } from "./pages/Releases";
import { Shop } from "./pages/Shop";
import { SmartLink } from "./pages/SmartLink";

export function App() {
  return (
    <RadioProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/listen/:slug" element={<SmartLink />} />
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/news" element={<News />} />
              <Route path="/about" element={<About />} />
              <Route path="/manifesto" element={<Navigate to="/about" replace />} />
              <Route path="/releases" element={<Releases />} />
              <Route path="/releases/:slug" element={<ReleaseDetail />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:slug" element={<Product />} />
              <Route path="/dates" element={<Dates />} />
              <Route path="/parties" element={<Navigate to="/dates" replace />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
          <Analytics />
        </BrowserRouter>
      </CartProvider>
    </RadioProvider>
  );
}
