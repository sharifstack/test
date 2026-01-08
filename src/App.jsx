import { LoginForm } from "./components/login-form";
import { BrowserRouter, Routes, Route } from "react-router";
import ProductList from "./components/ProductList";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CreateProduct from "./components/CreateProduct";

function App() {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/create-product" element={<CreateProduct />} />

          <Route path="/login" element={<LoginForm />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
