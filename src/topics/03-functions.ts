

function addNumbers (a: number, b: number): number {
    return a + b;
}

const addNumbersArrow = (a: number, b: number): string => {
    return `${a + b}`;
}


function multuply(firstnumber: number, secondNumber?: number, base: number = 2){
    return firstnumber * base;
}

//const result = addNumbers(1, 2);
//const result2:string = addNumbersArrow(1, 2);
//const nultiply = multuply(5);

//console.log({ result, result2, nultiply });

interface Character {
    name:string;
    hp: number;
    showHp: () => void;
}

const strider: Character = {
    name: 'Strider',
    hp: 50,
    showHp() {
        console.log(`Hp: ${this.hp}`);
    }
}

const healCharacter = (character: Character, hp: number) => {
    character.hp += hp;
}

healCharacter(strider, 10);

strider.showHp();


export { };