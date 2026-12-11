import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { API_URL, formatDate } from './utils.js'

export default function Home() {
    const [demonstrations, setDemonstrations] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        axios
            .get(`${API_URL}/api/demonstrations`)
            .then((response) => setDemonstrations(response.data))
            .catch(() => setError('A menetek betöltése nem sikerült.'))
    }, [])

    return (
        <main className="page home-page">
            <section className="container">
                <p className="eyebrow">Felvonulások 2026</p>
                <h1>Menetek és vezetőik</h1>
                <p className="text-muted intro">
                    Válassz egy menetet, és nézd meg a hozzá tartozó résztvevőket. A kereső a menet,
                    a párt és a résztvevők neve alapján dolgozik.
                </p>
                {error && <p className="empty-state">{error}</p>}
                <div className="card-grid">
                    {demonstrations.map((demonstration) => (
                        <Link
                            key={demonstration.id}
                            to={`/demonstrations/${demonstration.id}`}
                            className="card"
                        >
                            <div className="card-image">
                                {demonstration.image ? (
                                    <img
                                        className="image"
                                        src={demonstration.image}
                                        alt={demonstration.name}
                                    />
                                ) : (
                                    <div className="image placeholder" />
                                )}
                                <span className="badge">{demonstration.count} fő</span>
                            </div>
                            <div className="card-body">
                                <h2>{demonstration.name}</h2>
                                <p className="text-muted">{formatDate(demonstration.date)}</p>
                                <div className="card-footer">
                                    <div>
                                        <p className="label">Szervező párt</p>
                                        <p className="party">{demonstration.party}</p>
                                    </div>
                                    <div className="leader">
                                        {demonstration.leader_image ? (
                                            <img
                                                className="avatar"
                                                src={demonstration.leader_image}
                                                alt={demonstration.leader_name}
                                            />
                                        ) : (
                                            <div className="avatar placeholder" />
                                        )}
                                        <span>{demonstration.leader_name}</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}
