import axios from 'axios'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { API_URL, formatDate } from './utils.js'

export default function Attendants() {
    const { id } = useParams()
    const [demonstration, setDemonstration] = useState(null)
    const [attendants, setAttendants] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        Promise.all([
            axios.get(`${API_URL}/api/demonstrations`),
            axios.get(`${API_URL}/api/attendants/by-demonstration/${id}`)
        ])
            .then(([demonstrationsResponse, attendantsResponse]) => {
                const found = demonstrationsResponse.data.find((item) => item.id === Number(id))
                setDemonstration(found || null)
                setAttendants(attendantsResponse.data)
                setError(found ? '' : 'Nincs ilyen menet.')
            })
            .catch(() => setError('Az adatok betöltése nem sikerült.'))
    }, [id])

    return (
        <main className="page">
            <div className="container">
                {error && <p className="empty-state">{error}</p>}
                {demonstration && (
                    <section className="card details">
                        {demonstration.image ? (
                            <img
                                className="image details-image"
                                src={demonstration.image}
                                alt={demonstration.name}
                            />
                        ) : (
                            <div className="image details-image placeholder" />
                        )}
                        <div className="details-text">
                            <p className="eyebrow">Menet részletei</p>
                            <h1>{demonstration.name}</h1>
                            <p className="text-muted">
                                {formatDate(demonstration.date)} • {demonstration.party} •{' '}
                                {demonstration.count} fő
                            </p>
                            <div className="leader leader-box">
                                {demonstration.leader_image ? (
                                    <img
                                        className="avatar"
                                        src={demonstration.leader_image}
                                        alt={demonstration.leader_name}
                                    />
                                ) : (
                                    <div className="avatar placeholder" />
                                )}
                                <div>
                                    <p className="label">Vezető</p>
                                    <p className="party">{demonstration.leader_name}</p>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
                <section className="card attendants">
                    <div className="attendants-header">
                        <div>
                            <h2>Résztvevők</h2>
                            <p className="text-muted">
                                A kiválasztott menethez tartozó résztvevők.
                            </p>
                        </div>
                        <span className="badge">{attendants.length} találat</span>
                    </div>
                    <div className="card-grid attendant-grid">
                        {attendants.map((attendant) => (
                            <article key={attendant.id} className="card">
                                {attendant.image ? (
                                    <img
                                        className="image attendant-image"
                                        src={attendant.image}
                                        alt={attendant.name}
                                    />
                                ) : (
                                    <div className="image attendant-image placeholder" />
                                )}
                                <div className="card-body">
                                    <h3>{attendant.name}</h3>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    )
}
