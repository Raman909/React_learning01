import { createContext,useCallback, useReducer } from "react";

export const TaskContext = createContext(null);

const reducer = (data, action) => {

  switch (action.type) {
     case "ADD":
      return [...data, { text: action.payload, comp: false }];

    case "EDIT":

      return data.map((item, index) =>
        index === action.payload.index
          ? { ...item, text: action.payload.newvalue }
          : item
      );

    case "DELETE":

      return data.filter((_, index) => index !== action.payload);

    case "TOGGLE":

      return data.map((item, index) =>
        index === action.payload
          ? { ...item, comp: !item.comp }
          : item
      );

      default:
      return data;
  }
};

export const TaskProvider = ({ children }) => {
 
  const initialState = [{ text: "Hello World", comp: false }];
  const [state, dispatch] = useReducer(reducer, initialState);

  return (

    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );

  

};

export const useTasks = ()=>{
    return useContext(TaskContext);
};
