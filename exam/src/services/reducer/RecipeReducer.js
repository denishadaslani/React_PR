const initalState = {
    Recipes: [],
    Recipe: null,
    isError: false,
    isCreated: false,
    isUpdated: false
}

export const RecipeReducer = (state = initalState, action) => {
    switch (action.type) {

        case "ADD_RECIPE_SUC":
            return {
                ...state,
                // Recipes: [...state.Recipes, action.payload],
                isCreated: true,
                isError: ""
            }

        case "ADD_RECIPE_REJ":
            return {
                ...state,
                isError: action.message
            }

        case "GET_ALL_RECIPE_SUC":
            return {
                ...state,
                Recipes: action.payload,
                isCreated: false,
                isError: "",
                isUpdated: false
            }

        case "GET_ALL_RECIPE_REJ":
            return {
                ...state,
                isCreated: false,
                isError: action.message
            }

        case "DELETE_RECIPE_REJ":
            return {
                ...state,
                isError: action.message
            }
        case "GET_RECIPE_REJ":
            return {
                ...state,
                isError: action.message
            }
        case "GET_RECIPE_SUC":
            return {
                ...state,
                Recipe: action.payload
            }

        case "UPDATE_RECIPE_REJ":
            return {
                ...state,
                Recipe: null,
                isUpdated: true
            }

        case "UPDATE_RECIPE_SUC":
            return {
                ...state,
                Recipe: null,
                isUpdated: true
            };

        default:
            return state;
    }
}


 