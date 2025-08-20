
const musicPlaylist = [
  "Tom Sawyer",
  "Sabotage",
  "I Wanna Dance With Somebody",
  "Don't Speak",
  "Bulls On Parade",
  "Thriller",
  "The Breaks",
  "Brick",
  "Aeroplane Over the Sea",
  "Tubthumping"
];

console.log(musicPlaylist);

let shiftedElement = musicPlaylist.shift();
let poppedElement = musicPlaylist.pop();

console.log(musicPlaylist);

 musicPlaylist.push("Paradise City");
 musicPlaylist.unshift("Back in Black","Hey Jude");

console.log(musicPlaylist);