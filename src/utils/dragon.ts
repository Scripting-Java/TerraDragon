import type { game } from "../types/game"

export type dragonGrowth = "egg" | "hatchling" | "young" | "adult"

export interface dragon {
    growth: dragonGrowth,
    level: number,
    needs: {
        wood: number,
        stone: number,
        fish: number,
        money: number,
        guards: number,
        people: number
    },
    buffs: {
        money: number,
        people: number,
        guards: number,
        wood: number,
        stone: number,
        fish: number
    }
}

export const egg: dragon = {
    growth: "egg",
    level: 1,
    needs: {
        wood: 0,
        stone: 0,
        fish: 0,
        money: 0,
        guards: 0,
        people: 0
    },
    buffs: {
        money: 0.85,
        people: 0.9,
        guards: 0.9,
        wood: 0.85,
        stone: 0.85,
        fish: 0.75
    }
}

export const hatchling: dragon = {
    growth: "hatchling",
    level: 2,
    needs: {
        wood: 100,
        stone: 100,
        fish: 100,
        money: 1000,
        guards: 100,
        people: 250
    },
    buffs: {
        money: 0.9,
        people: 0.95,
        guards: 0.95,
        wood: 0.7,
        stone: 0.9,
        fish: 0.7
    }
}

export const young: dragon = {
    growth: "young",
    level: 3,
    needs: {
        wood: 250,
        stone: 250,
        fish: 250,
        money: 10000,
        guards: 500,
        people: 1000
    },
    buffs: {
        money: 1.05,
        people: 0.95,
        guards: 0.95,
        wood: 0.9,
        stone: 0.9,
        fish: 0.9
    }
}

export const adult: dragon = {
    growth: "adult",
    level: 4,
    needs: {
        wood: 1000,
        stone: 1000,
        fish: 1000,
        money: 100000,
        guards: 1000,
        people: 2500
    },
    buffs: {
        money: 1.4,
        people: 1.2,
        guards: 1.2,
        wood: 1.1,
        stone: 1.1,
        fish: 1.05
    }
}

export function nextDragon(dragon:dragon):dragon|null{
    if(dragon.growth==="egg")
        return hatchling
    if(dragon.growth==="hatchling")
        return young
    if(dragon.growth==="young")
        return adult
    if(dragon.growth==="adult")
        return null
    return null
}

export function canGrowDragon(game:game):boolean{
    const next = nextDragon(game.dragon)
    if(!next)
        return false
    const needs = next.needs
    return(
        game.resources.wood>=needs.wood&&
        game.resources.stone>=needs.stone&&
        game.resources.fish>=needs.fish&&
        game.money>=needs.money&&
        game.people>=needs.people&&
        game.guards>=needs.guards
    )
}

export function growDragon(game:game):game{
    if(!canGrowDragon(game))
        return game
    const next = nextDragon(game.dragon)!
    const needs = next.needs

    return{
        ...game,
        money:game.money-needs.money,
        people:game.people-needs.people,
        guards:game.guards-needs.guards,
        resources:{
            wood:game.resources.wood-needs.wood,
            stone:game.resources.stone-needs.stone,
            fish:game.resources.fish-needs.fish
        },
        dragon:next    
    }
}