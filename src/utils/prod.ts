import type { game } from "../types/game";

export function getProduction(game:game):game{
    let money = 0
    let people = 0 
    let guards = 0
    for(const tile of game.tiles){
        if(!tile.unlocked||!tile.building)
            continue
        const level = tile.buildingLevel ?? 1
        if(tile.building==="office")
            money+=1*level
        else if(tile.building==="house")
            people+=0.2*level
        else if(tile.building==="barracks")
            guards+=0.1*level
    }
    return{...game,money:game.money+money, people:game.people+people,guards:game.guards+guards}
}