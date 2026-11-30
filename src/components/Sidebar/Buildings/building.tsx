import type { buildingType, game, Tile } from "../../../types/game";
import { canBuild, getBuildCost } from "../../../utils/build";
import { formatMoney, formatNumber } from "../../../utils/formatter";
import "./building.css"

interface building {
    game: game,
    selected: Tile | null,
    build: (building: buildingType) => void,
    panelPos: { x: number, y: number }
}

const buildTypes: buildingType[] = ["house", "barracks", "office"]

export function Buildings({ game, selected, build, panelPos }: building) {
    let tile = false
    if (selected !== null && selected.unlocked && selected.type === "plains" && selected.building === null)
        tile = true

    return (
        <div className="buildingPanel" style={{ left: panelPos.x + 250, top: panelPos.y }}>
            <h2>Buildings</h2>
            {!selected && <p className="warning">Select an empty plains tile first!</p>}
            {selected && !selected.unlocked && <p className="warning">Select an unlocked empty plains tile first!</p>}
            {selected && selected.building && <p className="warning">Select an unlocked empty plains tile with no buildings on it!</p>}
            {tile && buildTypes.map(type => {
                const cost = getBuildCost(type, game)
                if (!cost)
                    return null
                return (
                    <div key={type} className="buildCosts">
                        <details>
                            <summary>
                                {type.substring(0, 1).toUpperCase() + type.substring(1, type.length)} Cost:
                            </summary>
                            <p>Money: <span>${formatMoney(cost.money)}</span></p>
                            <p>People: <span>{formatNumber(cost.people)}</span></p>
                            <p>Guards: <span>{formatNumber(cost.guards)}</span></p>
                            <button className="buildButton" disabled={!tile || !canBuild(type, game)} onClick={() => build(type)}>Build</button>
                        </details>
                    </div>
                )
            })}
        </div>
    )
}