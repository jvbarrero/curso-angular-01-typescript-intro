export {};

interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    detiails: Details;
}

interface Details {
    autor: string;
    year: number;
}


const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Mess",
    detiails: {
        autor: 'Ed Sheeran',
        year: 2015
    }
}

const {song: ahotherSong, songDuration: duration, detiails} = audioPlayer;
const {autor} = detiails;

//console.log('Song ' + ahotherSong);
//console.log('Duration ' + duration);
//console.log('Author ' + autor);



const dbz: string[] = ['Goku','Vegeta','Trunks'];

const [, , trunks] = dbz;
const [, , , otro = 'Not found'] = dbz;

console.log('Personaje 3: ', trunks)
console.log('Personaje 4: ', otro)

