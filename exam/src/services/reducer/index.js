import { combineReducers } from "redux";
import { authReducer } from "./autenticationReduser";
import { RecipeReducer } from "./RecipeReducer";

export const rootReducer = combineReducers({
  RecipeReducer,
  authReducer,
})