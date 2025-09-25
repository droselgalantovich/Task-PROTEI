import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ATCAdvantages } from "./components/ATCAdvantages/ATCAdvantages";
import { Layout } from "./components/Layout";
import { ReviewATC } from "./components/ReviewATC/ReviewATC";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<ATCAdvantages />} />
          <Route path="reviewATC" element={<ReviewATC />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
