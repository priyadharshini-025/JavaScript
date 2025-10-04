//To inform the no.of rounds played , tell once 3 rounds over that game is over
// let rounds=0
// do
// {
//     rounds++;
//     console.log("Played round "+rounds);
//     playAgain = (rounds<3)? true : false
// }while(playAgain);

let rounds=1
do
{    
    console.log("Played round "+rounds);
    playAgain = (rounds<3)? true : false
    rounds++;
}while(playAgain);
console.log("game over")