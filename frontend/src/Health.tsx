import { useState, useEffect } from 'react'

function Health() {
    type Status = 'Loading...' | 'Online' | 'Offline'
    const [status, setStatus] = useState<Status>('Loading...');

    useEffect(() => {
        fetch('/api/v1/health')
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Health check failed: ${response.status}`)
                }
                setStatus('Online')
            })
            .catch((error) => {
                console.error('Error fetching data: ', error)
                setStatus('Offline')
            })
    }, []);

    return(
        <div>
            <p>{status}</p>
        </div>
    )
}

export default Health