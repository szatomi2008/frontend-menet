import { Route, Routes } from 'react-router-dom'

import './App.css'
import Attendants from './Attendants.jsx'
import Home from './Home.jsx'
import MyMenu from './MyMenu.jsx'
import SearchResult from './SearchResult.jsx'

export default function App() {
    return (
        <div className="app-shell">
            <MyMenu />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/demonstrations/:id" element={<Attendants />} />
                <Route path="/search/:searchedWord" element={<SearchResult />} />
            </Routes>
        </div>
    )
}
