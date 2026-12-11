import { useState } from 'react'
import { FaHome, FaSearch } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'

export default function MyMenu() {
    const [searchedWord, setSearchedWord] = useState('')
    const navigate = useNavigate()

    function handleSubmit(event) {
        event.preventDefault()
        const word = searchedWord.trim()
        if (word.length < 3) {
            return
        }
        navigate(`/search/${encodeURIComponent(word)}`)
    }

    return (
        <nav className="menu">
            <Link to="/" className="menu-home">
                <FaHome />
                <span>Kezdőlap</span>
            </Link>
            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={searchedWord}
                    onChange={(event) => setSearchedWord(event.target.value)}
                    placeholder="Keresés menet, párt vagy résztvevő alapján"
                />
                <button type="submit" className="button" aria-label="Keresés">
                    <FaSearch />
                </button>
            </form>
        </nav>
    )
}
