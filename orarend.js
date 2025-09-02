import input from "./input.js";

async function menu(){
    console.log("1 - ora hozzadasa 2 - orarend listazasa 3 - exit")

    const userInput = await input("");

    switch(userInput){
        case "1":
            //add
            const userInput = await input("Hány órát?");
            addLessons(userInput);
            break;
        case "2":
            listLessons();
            break;
        default:
            //exit
            console.log("exit")
            break;
    }
}
menu();

const orarend = {
    hetfo: [],
    kedd: [],
    szerda: [],
    csutortok: [],
    pentek:[]
}

async function addLessons(num){
    for(let i = 0; i<num;i++){
        const day = await input("Nap: ");
        const lesson = await input("Óra: ");
        orarend[day].push(lesson);
    }
    menu();
}

function listLessons(){
    console.log(orarend)
    menu();
}