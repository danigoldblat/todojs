import input from "analiza-sync";
import { createTask,editTaskByID,ViewByTaskName,ViewByDateGFromOldest,ViewByDateFromNewest,ViewByStatus,deletion} from "./function.js";
import { DB } from "./DB.js";



while(true){
    const action = Number(input(`
    Welcome to the task list !!
    
    To create a task press 1
    To view  a task press  2
    To edit  a task press  3
    To delete a task press 4
    To exit press 5
    `));
    switch(action){
        case 1:
            createTask(DB)
            break
        case 2:
            const display_result = Number(input(`
            How do you want to view the tasks?
            1. By task name
            2. By date from oldest to newest
            3. By date from newest to oldest
            4. By completion status
                `))
            switch(display_result){
                case 1:
                    ViewByTaskName(DB)
                    break
                case 2:
                    ViewByDateGFromOldest(DB)








                    
                    break
                case 3:
                    ViewByDateFromNewest(DB)
                    break
                case 4:
                    ViewByStatus(DB)
                    break
                }break
        case 3:
            editTaskByID(DB)
            break
        case 4:
            deletion(DB)
            break
        case 5:
            break
    }
    

}