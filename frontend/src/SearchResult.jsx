import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { API_URL, formatDate } from './utils.js'

export default function SearchResult() {
    const { searchedWord } = useParams()
    const [results, setResults] = useState([])
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (searchedWord.trim().length < 3) {
            setResults([])
            setMessage('A kereséshez legalább 3 karakter szükséges.')
            return
        }
        axios
            .get(`${API_URL}/api/marching/by-search/${encodeURIComponent(searchedWord)}`)
            .then((response) => {
                setResults(response.data)
                setMessage(response.data.length === 0 ? 'A keresés nem adott találatot.' : '')
            })
            .catch(() => {
                setResults([])
                setMessage('A keresés nem sikerült.')
            })
    }, [searchedWord])

    return (
        <main className="page">
            <div className="container">
                <section className="card search">
                    <p className="eyebrow">Keresés</p>
                    <h1>Találatok erre: {searchedWord}</h1>
                    <p className="text-muted">
                        A találatok a menet nevében, a résztvevő nevében vagy a párt nevében
                        egyeznek.
                    </p>
                    {message && <p className="empty-state">{message}</p>}
                    <div className="card-grid result-grid">
                        {results.map((result) => (
                            <article
                                key={`${result.demonstration_id}-${result.attendant_id}`}
                                className="card"
                            >
                                <div className="result-images">
                                    {result.demonstration_image ? (
                                        <img
                                            className="image"
                                            src={result.demonstration_image}
                                            alt={result.demonstration_name}
                                        />
                                    ) : (
                                        <div className="image placeholder" />
                                    )}
                                    {result.attendant_image ? (
                                        <img
                                            className="image"
                                            src={result.attendant_image}
                                            alt={result.attendant_name}
                                        />
                                    ) : (
                                        <div className="image placeholder" />
                                    )}
                                </div>
                                <div className="card-body">
                                    <h2>{result.demonstration_name}</h2>
                                    <p>
                                        <strong>Párt:</strong> {result.party}
                                    </p>
                                    <p>
                                        <strong>Dátum:</strong> {formatDate(result.date)}
                                    </p>
                                    <p>
                                        <strong>Résztvevő:</strong> {result.attendant_name}
                                    </p>
                                    <p className="text-muted">Létszám: {result.count} fő</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}
