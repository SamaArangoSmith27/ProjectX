import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";

export default function App() {
    return (
        <BrowserRouter>
            <nav><Link to="/">Home</Link></nav>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/" element={<daycare />}/>
                <Route path="/" element={<helper />}/>
                <Route path="/" element={<posts />}/>
                <Route path="/" element={<id />}/>
            </Routes>
        </BrowserRouter>
    );
}