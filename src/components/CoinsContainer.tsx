import { useEffect, useRef, useState } from "react"
import type { CoinInterface } from "../interfaces/Coin"
import CoinsTable from "./CoinsTable"
import CoinsNotFound from "./CoinsNotFound"
import { API_URL, URL_COINS, COINGECKO_API_KEY  } from "../constants/api"


const CoinsContainer = () => {

    const [coinsList, setCoinList] = useState<CoinInterface[]>([])
    const [coinsListOriginal, setCoinListOriginal] = useState<CoinInterface[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)
    const searchInput = useRef<HTMLInputElement>(null)

    useEffect(() => {
        fetch(`${API_URL}${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}`)
        .then(response => response.json())
        .then(data => { 
            setCoinList(data);
            setCoinListOriginal(data);
            setLoading(false);
        })
        .catch(error => {
            console.error('Error al obtener datos:', error);
            setError('Error al obtener datos');
        })
        .finally(() => {
            setLoading(false);
        })
    }, []);

    const handleSearch = () => {
        const searchValue = searchInput.current?.value.toLowerCase() || ''
        const newCoinList = coinsListOriginal.filter(coin => coin.name.toLowerCase().includes(searchValue))
        setCoinList(newCoinList)
    }

    if (loading) { 
        return (
            <div className="flex justify-center items-center h-64">
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-600 h-10 w-10"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-red-600">{error}</p>
            </div>
        )
    }

    return(
        <>
            <input 
                type="text" 
                placeholder="Buscar criptomoneda" 
                ref={searchInput} 
                onChange={handleSearch}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-gray-600 transition-colors duration-200"            />

            

            {
                coinsList.length > 0 ? 
                    <CoinsTable coins={coinsList} /> : <CoinsNotFound />
            }

            
        </>
        
    )
}

export default CoinsContainer