{/* Main "container" portion of the program */}

import {useState, useEffect} from 'react';
import MarketHome from './pages/PortfolioHome';

function App() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const CHALLENGE_ID = '121794b7-d5a6-4521-bd57-f2232e623457';

    useEffect(() => {
        const fetchData = async() => {
            try {
                const response = await fetch (`https://challenge.generatenu.com/api/v1/challenge/frontend/${CHALLENGE_ID}`)
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                console.log('API Data:', data);

                if (data && Array.isArray(data)) {
                    setItems(data);
                } else if (data && data.items && Array.isArray(data.items)) {
                    setItems(data.items);
                } else {
                    setItems([]); // fall back to empty array
                }
            } catch (err) {
                console.error('Fetch Error: ', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
            <p>Loading stolen goods... </p>
        </div>;
    }

    return (
        <MarketHome items={items}/>
    );
}

export default App;