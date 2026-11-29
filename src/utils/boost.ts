import type { Tile } from "../types/game";

export interface boosts{
    money:number,
    people:number,
    guards:number,
    wood:number,
    stone:number,
    fish:number
}

export function getBoosts(tiles:Tile[]): boosts{
    const boost:boosts = {
        money: 1,
        people: 1,
        guards: 1,
        wood: 1,
        stone: 1,
        fish: 1
    }
    for(const tile of tiles){
        if(!tile.unlocked||tile.type!=="boost")
            continue
        if(tile.boost==="statue"){
            boost.money+=0.25
            boost.people+=0.15
            boost.guards+=0.1
            boost.wood+=0.05
            boost.stone+=0.025
            boost.fish+=0.05
        }
        if(tile.boost==="relic"){
            boost.money*=0.99
            boost.people*=0.95
            boost.guards*=1.02
            boost.wood*=0.97
            boost.stone*=0.99
            boost.fish*=0.99
        }
    }
    return boost
}
