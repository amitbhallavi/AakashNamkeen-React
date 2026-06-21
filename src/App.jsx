import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import store from "./store/store";
import AakashHome from "./pages/AakashHome";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AakashHome />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
