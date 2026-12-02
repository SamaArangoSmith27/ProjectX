import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import PostAlert from "./pages/PostAlert";

export default function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/post-alert">Post an Alert</Link>
                {/* 👉 2. Add a Link to "/post-alert" that says "Post an Alert" */}
            </nav>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/post-alert" element={<PostAlert />} />
                {/* 👉 3. Add a Route: path "/post-alert" shows PostAlert */}
            </Routes>
        </BrowserRouter>
    );
}