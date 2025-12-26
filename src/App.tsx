import { Route, Routes } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/home";
import Navbar from "./componenets/nav-bar";
import ProfilePage from "./pages/profile";
import RegisterPage from "./pages/register";

function App() {
  return (
    <div className="app-container bg-bg1">
      <Navbar></Navbar>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login></Login>} />
          <Route path="/register" element={<RegisterPage></RegisterPage>} />
          <Route path="/profile" element={<ProfilePage></ProfilePage>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
