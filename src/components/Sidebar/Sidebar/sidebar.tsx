import { useState } from "react";
import type { buildingType, game, Tile } from "../../../types/game";
import { Resources } from "../Resources/resources";
import "./sidebar.css"
import { Inventory } from "../Inventory/inventory";
import { Buildings } from "../Buildings/building";
import { Dragon } from "../Dragon/dragon";

interface Sidebar {
    game: game,
    selected: Tile|null,
    build:(building:buildingType)=>void,
    buildPanPos:{x:number,y:number},
    growDragon: ()=>void
}

export function Sidebar({ game, selected,build,buildPanPos,growDragon }: Sidebar) {
    const [panel, setPanel] = useState<string | null>(null)
    function togglePanel(name:("inventory"|"resources"|"buildings"|"dragon")){
        if(name===panel)
            setPanel(null)
        else
            setPanel(name)
    }
    return (
        <div>
            <div className="sidebar">
                <button onClick={()=>togglePanel("inventory")}>Inventory</button>
                <button onClick={()=>togglePanel("resources")}>Resources</button>
                <button onClick={()=>togglePanel("buildings")}>Buildings</button>
                <button onClick={()=>togglePanel("dragon")}>Dragon</button>
            </div>
            {panel==="inventory" && <Inventory game={game}></Inventory>}
            {panel==="resources" && <Resources game={game}></Resources>}
            {panel==="buildings"&&<Buildings game={game} selected={selected} build={build} panelPos={buildPanPos}></Buildings>}
            {panel==="dragon"&&<Dragon game={game} grow={growDragon}></Dragon>}
        </div>
    )
} 