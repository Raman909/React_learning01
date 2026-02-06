import { useMemo } from "react";

function useSearchTasks (task,search){
    return useMemo(()=>{
        if(!search.trim())
            return task

    
    return task.filter(task => task.text.includes(search))

}, [task,search])
}
export default useSearchTasks