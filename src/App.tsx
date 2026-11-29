import { useState, useEffect } from 'react'
import './App.css'
import { Map } from './components/Map/map'
import type { Tile, game } from './types/game'
import { starting } from './utils/init'
import { getVisibleTiles } from './utils/getVisibleTiles'
import { unlockTile } from './utils/unlockTile'
import { getTiles } from './utils/tileGenerator'
import { Sidebar } from './components/Sidebar/Sidebar/sidebar'
import { TileInfo } from './components/Tile/tile'
import { getProd } from './utils/prod'
import { upgradeBuilding } from './utils/upgrade'

function App() {
  const [tier, setTier] = useState(2)
  const [selected, setSelected] = useState<Tile | null>(null)
  const [game, setGame] = useState<game>({ ...starting, tiles: getTiles(2, 1, starting.tiles) })
  const [tilePos, setTilePos] = useState({ x: 0, y: 0 })
  
  function handleUnlock() {
    if (!selected)
      return
    const next = unlockTile(selected, game)
    if (next) {
      const tileTier = Math.max(Math.abs(selected.x), Math.abs(selected.y))
      if (tileTier >= tier) {
        const newTier = tier+1
        setTier(newTier)
        next.tiles = getTiles(newTier,tier,next.tiles)
        }
      setGame(next)
      setSelected(next.tiles.find(prev => prev.id === selected.id) ?? null)
    }
  }

  function handleUpgrade() {
    if (!selected)
      return
    const next = upgradeBuilding(selected, game)
    setGame(next)
    setSelected(next.tiles.find(prev => prev.id === selected.id) ?? null)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setGame(prev => getProd(prev))
    }, 1000)
    return () => clearInterval(interval)
  }, [])


  return (
    <div>
      <p>Tier:{tier}</p>
      <Sidebar game={game}></Sidebar>
      <Map tiles={getVisibleTiles(game.tiles)} tier={tier} onSelect={setSelected} selected={selected} tilePos={setTilePos}></Map>

      {selected && (
        <TileInfo tile={selected} game={game} onUnlock={handleUnlock} pos={tilePos} upgrade={handleUpgrade} close={() => setSelected(null)}></TileInfo>
      )}
    </div>
  )
}

export default App
