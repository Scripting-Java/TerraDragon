export type dragonGrowth = "egg"|"hatchling"|"baby"|"young"|"adult"

export interface dragon{
    growth: dragonGrowth,
    level:number,
    size:number,
    needs:{
        wood:number,
        stone:number,
        fish:number,
        money:number,
        guards:number,
        people:number
    },
    buffs:{
        money:number,
        people:number,
        guards:number,
        wood:number,
        stone:number,
        fish:number
    }
}

export const egg: dragon = {
    growth: "egg",
    level: 1,
    size: 1,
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