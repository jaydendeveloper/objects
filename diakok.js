import input from "./input.js";

async function menu(){
    console.log("1 - Tanulok hozzadasa 2 - Tanulok listazasa 3 - exit")

    const userInput = await input("");

    switch(userInput){
        case "1":
            //add
            const userInput = await input("Hány felhasználót?");
            addUsers(userInput);
            break;
        case "2":
            listUsers();
            break;
        default:
            //exit
            console.log("exit")
            break;
    }
}
menu();

const users = [];

async function addUsers(num){

    for(let i = 0; i<num;i++){
        users.push({
            nev: await input("Név: "),
            email: await input("Email: ")
        })
    }
    menu();
}

function listUsers(){
    users.forEach(user=>{
        console.log("Tanuló neve: ", user.nev, " email: ", user.email)
    })

    menu();
}