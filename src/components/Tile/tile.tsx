import type { Tile, game } from "../../types/game";
import { formatMoney, formatNumber } from "../../utils/formatter";
import { getSpecificProd, getSpecificRes } from "../../utils/prod";
import { getTileCost, checkAdjacency } from "../../utils/tiles/unlockTile";
import { canUpgrade, getUpgradeCost } from "../../utils/upgrade";
import "./tile.css"
interface tile {
    tile: Tile,
    game: game,
    onUnlock: () => void,
    pos: { x: number, y: number },
    upgrade: () => void,
    close: () => void
}

export function TileInfo({ tile, game, onUnlock, pos, upgrade, close }: tile) {
    const cost = getTileCost(tile)
    const adjacent = checkAdjacency(tile, game.tiles)
    const prod = getSpecificProd(tile)
    const res = getSpecificRes(tile)
    const upCost = getUpgradeCost(tile)
    const afford = canUpgrade(tile, game)
    return (
        <div className="tileInfo" style={{ left: pos.x, top: pos.y }}>
            <h2>Tile Info:</h2>
            <button className="X" onClick={close}></button>
            {!tile.unlocked ? (
                <>
                    <h3 className="bg">Locked </h3>
                    <h3>{tile.type.substring(0, 1).toUpperCase() + tile.type.substring(1, tile.type.length)} Tile</h3>
                    <details>
                        <summary>
                            <h3>▼ Costs:</h3>
                        </summary>
                        <p>Money: <span>${formatMoney(cost.money)}</span></p>
                        <p>People: <span>{formatNumber(cost.people)}</span></p>
                        <p>Guards: <span>{formatNumber(cost.guards)}</span></p>
                    </details>
                    <button onClick={onUnlock} disabled={!adjacent || game.money < cost.money || game.people < cost.people || game.guards < cost.guards}>
                        Unlock Tile
                    </button>
                </>
            ) : (
                <>
                    <h3 className="bg">Unlocked</h3>
                    <h3>{tile.type.substring(0, 1).toUpperCase() + tile.type.substring(1, tile.type.length)} Tile</h3>
                    {tile.building && (
                        <>
                            <p>Building: {tile.building.substring(0, 1).toUpperCase() + tile.building.substring(1, tile.building.length)}</p>
                            <p>Level: {tile.buildingLevel}</p>
                        </>
                    )}
                    {tile.resource && <p>Resource: {tile.resource}</p>}
                    {res && (
                        (
                            <>
                                <h3>Production</h3>
                                <p><span>{res.amt}</span> {res.res.substring(0, 1).toUpperCase() + res.res.substring(1, res.res.length)} / second</p>
                            </>
                        )
                    )}
                    {tile.boost && <p>Boost: {tile.boost}</p>}
                    {tile.building && tile.building != "townHall" && (
                        <>
                            {prod && (
                                <>
                                    <h3>Production</h3>
                                    <p><span>{formatMoney(prod.amt)}</span> {prod.prod.substring(0, 1).toUpperCase() + prod.prod.substring(1, prod.prod.length)} / second</p>
                                </>
                            )}
                            {upCost && (
                                <>
                            <details>
                                <summary>
                                   <h3>▼ Upgrade Cost</h3>
                                </summary>
                                <p>Money: ${formatMoney(upCost.money)}</p>
                                <p>People: {formatNumber(upCost.people)}</p>
                                <p>Guards: {formatNumber(upCost.guards)}</p>
                            </details>
                            <button onClick={upgrade}>Upgrade</button>
                            </>
                            )}
                        </>
                    )}
                </>
            )}
        </div>
    )
}