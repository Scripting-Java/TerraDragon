# TerraDragon
Terra Dragon! A Forge of Empires ish strategy game where the goal is centered around being a peaceful civilization to grow your dragon & city. 

Play At:https://scripting-java.github.io/TerraDragon/

## Objective (Basically restated from above)
To expand your kingdom by gaining more resources and upgrading your civilization so you can feed & grow your very hungry dragon.

## How To Play
You start with a small 3 x 3 kingdom, and it's up to you to decide what you're going to do. 
You start with 1 town hall(also your dragon egg's house), 5 houses(for people because your civilization might need those later), 2 barracks(you have to protect your civilization!), and 1 office(someone has to pay the bills).
Apart from that you start with $10, 5 people, and 2 guards. 
As the king, you must make decisions to grow your kingdom & your dragon because the dragon helps you a lot.(Would you want to fight your neighbors if they had a huge dragon and you didn't?)

The main goal is to purchase new tiles and to build things on them for resources. You can't build on resource tiles or boost tiles because those are landmarks. It'd be pretty silly if you tried to level a mountain to build something on it(if you were in the 1500s). 

To become more powerful, you need more buildings.


Building|Purpose|Production
|---|---|---|
House|Generates People|0.2 People/second
Barracks|Generates Guards|0.1 Guards/sec(they need a lot of training)
Office|Generates Money|$1/sec

Production happens automatically so while you explore around your kingdom, your people will be hard at work.

## Expansion
Your kingdom is made up of tiles arranged in rings around the center of your city.
To expand, you click on a locked tile(click on it to find out if it is locked/unlocked) and buy it after looking at the costs.
However, buying tiles does nothing(unless it's a resource or boost tile)
If you bought some plains lands in the 1500, you could farm on it, but you don't even have any animals in this case!
So it's pretty useless. 
To get something out of it, open the buildings panel, and choose what you want to build.
After building your building of choice, you now have more production.

## Tiles:
Plains
- You can build things on it
- Does not do anything when simply unlocked
Resource:
- Forests produce wood
- Mountains produce stone
- Lakes produce fish
- You need these resources along with your basic 3 goods(people,guards,money) to feed and tend to your dragon.
Boost Tiles:
- Ancient tiles that you uncover which give you bonuses
- Statues give you nice buffs
- But beware, with great power comes great responsibility
- Ancient relics fuel your greed and can hurt you(your production)!

## Buildings
If you've read how to play then you know about the different types of buildings.
What's more important is that you can upgrade each building.
Each upgrade buffs that specific building's production by 12%
That's useful because sometimes it's better to focus inwards than expand outwards!!! - Some Philosopher Probably

## Values
Now a lot of the values can be found in their specific files and subject to change. As of when I'm pushing this project for week 6, they are:
    
### Statue 

 Item | Bonus 
 --------------- | ----- 
 Money           | +25%  
People          | +15%  
Guards          | +10%  
 Wood            | +5%  
 Stone           | +2.5% 
Fish            | +5%   

### Relic Bonuses

 Item | Bonus 
 --------------- | ----- 
 Money           | -1%   
 People          | -5%  
Guards          | +2%   
 Wood            | -3%   
 Stone           | -1%  
 Fish            | -1%   

## Dragon 
This is the main objective of the game.
As you can see small dragon eats a lot of stuff
But when they become big dragon, they help you a lot
Get big dragon to become strongest nation!

 Dragon Stage | Money | People | Guards | Wood | Stone | Fish 
 ------------ | ----- | ------ | ------ | ---- | ----- | ----
 Egg          | -15%  | -10%   | -10%   | -15% | -15%  | -25% 
 Hatchling    | -10%  | -5%    | -5%    | -30% | -10%  | -30% 
Young        | +5%   | -5%    | -5%    | -10% | -10%  | -10% 
 Adult        | +40%  | +20%   | +20%   | +10% | +10%  | +5%  

 ## How I made It
 React w/ Typescript
 I made it with React w/ Typescript because I want to learn this framework and I've been using this for all of terra

 ## Why I made it
 I like making games, and in my mind it was the simplest way to use the fantasy theme 
 I did have other ideas, like a castle platformer, but making a platformer with react is hard & very bad & I really disliked it.