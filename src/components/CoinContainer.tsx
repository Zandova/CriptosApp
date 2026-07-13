import { useEffect, useState } from "react"
import { API_URL, COINGECKO_API_KEY, URL_COINS } from "../constants/api";
import { useParams } from "react-router-dom";
import type { CoinDetail } from "../interfaces/CoinDetail"
import { Star } from "lucide-react";

const Coin = () => {
    const [coin, setCoin] = useState<CoinDetail | null>(null)
    const [loading, setLoading] = useState<boolean>(true)   
    const { id } = useParams();

    useEffect(() => {
        fetch(`${API_URL}${URL_COINS}&x_cg_demo_api_key=${COINGECKO_API_KEY}&ids=${id}`)
        .then(response => response.json())
        .then(data => { 
            setCoin(data[0]);
            setLoading(false);
        })
        .catch(error => {
            console.error('Error al obtener datos:', error);
            setLoading(false);
        })   
    }, [id]);

    if (loading) { 
        return (
            <div className="flex justify-center items-center h-64">
                <div className="loader ease-linear rounded-full border-8 border-t-8 border-gray-600 h-10 w-10"></div>
            </div>
        )
    }

    if (!coin) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-400">No se encontró la moneda.</p>
      </div>
    )
  }

    const isPositive = coin.price_change_percentage_24h >= 0
    

    return(
        <div className="max-w-4xl mx-auto px-4 py-8">

      {/* Header de la moneda */}
      <div className="flex items-center gap-4 mb-8">
        <img src={coin.image} alt={coin.name} className="w-20 h-20" />
        <div>
          <h1 className="text-4xl font-bold text-gray-800">{coin.name}</h1>
          <span className="text-gray-600 uppercase text-sm">{coin.symbol}</span>
        </div>
        <span className=" ml-auto text-gray-800 text-sm border border-gray-800 px-3 py-1 rounded-full">
          #{coin.market_cap_rank}          
        </span>
        <span>
          <Star className="text-amber-500"/>
        </span>
      </div>

      {/* Precio principal */}
      <div className="bg-gray-800 rounded-2xl p-6 mb-4">
        <p className="text-gray-600 text-sm mb-1">Precio actual</p>
        <div className="flex items-end gap-3">
          <span className="text-4xl font-bold text-white">
            ${coin.current_price.toLocaleString()}
          </span>
          <span className={`text-lg font-semibold mb-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {isPositive ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
          </span>
        </div>
        <p className="text-gray-500 text-sm mt-1">
          Cambio 24h: <span className={isPositive ? 'text-green-400' : 'text-red-400'}>
            {isPositive ? '+' : ''}{coin.price_change_24h.toFixed(2)} USD
          </span>
        </p>
      </div>

      {/* Rango 24h */}
      <div className="bg-gray-800 rounded-2xl p-6 mb-4">
        <p className="text-gray-400 text-sm mb-3">Rango 24h</p>
        <div className="flex justify-between text-sm text-gray-300 mb-2">
          <span>Mínimo: <span className="text-red-400">${coin.low_24h.toLocaleString()}</span></span>
          <span>Máximo: <span className="text-green-400">${coin.high_24h.toLocaleString()}</span></span>
        </div>
        {/* Barra de rango */}
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-amber-400 h-2 rounded-full"
            style={{
              width: `${((coin.current_price - coin.low_24h) / (coin.high_24h - coin.low_24h)) * 100}%`
            }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-800 rounded-2xl p-5">
          <p className="text-gray-400 text-sm mb-1">Market Cap</p>
          <p className="text-white font-semibold">${coin.market_cap.toLocaleString()}</p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-5">
          <p className="text-gray-400 text-sm mb-1">Volumen 24h</p>
          <p className="text-white font-semibold">${coin.total_volume.toLocaleString()}</p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-5">
          <p className="text-gray-400 text-sm mb-1">Máximo histórico</p>
          <p className="text-white font-semibold">${coin.ath.toLocaleString()}</p>
          <p className="text-red-400 text-xs mt-1">{coin.ath_change_percentage.toFixed(2)}% desde ATH</p>
        </div>
        <div className="bg-gray-800 rounded-2xl p-5">
          <p className="text-gray-400 text-sm mb-1">Suministro circulante</p>
          <p className="text-white font-semibold">{coin.circulating_supply.toLocaleString()} <span className="text-gray-400 uppercase text-xs">{coin.symbol}</span></p>
        </div>
      </div>

    </div>
    )
}

export default Coin