import "assets/styles/index.scss";
import LayoutContainer from "components/layout/LayoutContainer";
import Home from "pages/home";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LayoutContainer />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  );
}

export default App;
