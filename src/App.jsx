import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Tasks from './pages/Tasks';
import Journal from './pages/Journal';
import Meals from './pages/Meals';

function Home() {
    return <h1>Journal cover</h1>;
}

export default function App() {
    return (
        <div>
            <Navbar />
            
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/todos" element={<Tasks />} />
                <Route path="/journals" element={<Journal />} />
                <Route path="/meals" element={<Meals />} />
            </Routes>
        </div>
    )
}