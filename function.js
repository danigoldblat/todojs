import input from "analiza-sync"
import { DB } from "./DB.js"
import { nanoid } from "nanoid"
// function ViewTasks(){
    // console.log(DB)
// }
const date = new Date()
const datenow = `${date.getDate()}/${date.getMonth()+1}/${date.getFullYear()}`

const ID = nanoid()
export function createTask(DB){
    const newTask = {
        name:input(`What is the name of the mission ?: `),
        status:input(`Press one of the following options :\n new \n Completed \n progress `),
        details:input(`enter task details: `),
        id:ID,
        Creation_date:datenow
    }
    DB.push(newTask)
}
   

export function editTaskByID(DB){
    const searchID = Number(input(`enter ID: `))
    const result = DB.find(({ ID }) => ID === searchID);{
        if(result){
            console.log(`
                What would you like to edit?:
                1. name.
                2. status.
                3. datails.
                `);
            
            const update = Number(input(`choose a number to update.: `))
            switch(update){
                case 1:
                    result.name=input(`Enter an updated name: `)
                    break
                case 2:
                    result.status=input(`Enter updated status: `)
                    break
                case 3:
                    result.details=input(`Enter updated details: `)  
                    break }}

        else{
            console.log(`oops no matching ID`)
        }
    }    
}

export function ViewByDateGFromOldest(DB){
    DB.sort((a,b)=> Number(b.Creation_date)-Number(a.Creation_date))
    console.log(DB);
}
export function ViewByDateFromNewest(DB){
    DB.sort((a,b)=> Number(a.Creation_date)-Number(b.Creation_date))
    console.log(DB);
}
export function ViewByTaskName(DB){
    const searchName = input(`enter name: `)
    const name_result = DB.find(({ name }) => name === searchName);{
        if(name_result){
            console.log(name_result)
        }
        else{
            console.log(`oops no matching name `)
        }
    }
}
export function ViewByStatus(DB){
    const array_by_status = []
    for(let i=0;i<DB.length;i++){
        if(DB[i].status===`new`)
            array_by_status.push(DB[i])
    }
    for(let i=0;i<DB.length;i++){
        if(DB[i].status===`Completed`)
            array_by_status.push(DB[i])
    }
    for(let i=0;i<DB.length;i++){
        if(DB[i].status===`progress`)
            array_by_status.push(DB[i])
    }       console.log(array_by_status)
}

export function deletion(DB){
    const deleteID = Number(input(`enter ID: `))
    const delete_result = DB.find(({ ID }) => ID === deleteID);{
        if(delete_result){
            DB.splice(delete_result,1)
        }
    } 
}