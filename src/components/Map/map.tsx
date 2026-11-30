import type { Tile } from "../../types/game";
import plains from "../../assets/PlainsTile.png"
import lake from "../../assets/Lake.png"
import mountain from "../../assets/Mountain.png"
import forest from "../../assets/Forest.png"
import statue from "../../assets/Statue.png"
import relic from "../../assets/Relic.png"
import castle from '../../assets/Castle.png'
import house from '../../assets/House.png'
import barracks from "../../assets/Barracks.png"
import office from "../../assets/Office.png"
import "./map.css"

interface map {
    tiles: Tile[],
    tier: number
    onSelect: (tile: Tile) => void
    selected: Tile | null,
    tilePos: (pos: { x: number, y: number }) => void
}

function getTileImg(tile: Tile) {
    if (tile.building === "townHall")
        return castle
    if(tile.building==="house")
        return house
    if(tile.building==="barracks")
        return barracks
    if(tile.building==="office")
        return office
    if (tile.type === "plains")
        return plains
    if (tile.type === "resource") {
        if (tile.resource === "forest")
            return forest
        if (tile.resource === "lake")
            return lake
        if (tile.resource === "mountain")
            return mountain
    }
    if (tile.type === "boost") {
        if (tile.boost === "relic")
            return relic
        if (tile.boost === "statue")
            return statue
    }

}


export function Map({ tiles, tier, onSelect, selected, tilePos }: map) {

    return (
        <div className="map">
            {tiles.map(tile => (
                <div key={tile.id} className={`tile ${tile.type} ${tile.building ? "building" : ""} ${selected?.id === tile.id ? "selected" : ""}`} style={{ gridColumn: tile.x + tier + 2, gridRow: tier - tile.y + 2 }} onClick={(pos) => { onSelect(tile); const bounds = pos.currentTarget.getBoundingClientRect(); tilePos({ x: bounds.right + 12, y: bounds.top }) }}>
                    <img src={getTileImg(tile)}></img>
                </div>
            ))}
        </div>
    )
}

