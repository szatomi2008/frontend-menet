export const API_URL = 'http://localhost:3000'

export function formatDate(isoDate) {
    return isoDate.slice(0, 10).split('-').join('. ') + '.'
}
