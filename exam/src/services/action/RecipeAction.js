import axios from "axios";
import { collection, getDocs, doc, setDoc, deleteDoc, updateDoc, getDoc } from "firebase/firestore";
import { db } from '../../config/firebase.config';

export const addNewRecipe = (data) => {
    return {
        type: "ADD_RECIPE_SUC",
        payload: data
    }
}
export const addNewRecipeRej = (msg) => {
    return (
        {
            type: "ADD_RECIPE_REJ",
            message: msg
        }
    )
}
export const getAllRecipe = (data) => {
    return (
        {
            type: "GET_ALL_RECIPE_SUC",
            payload: data
        }
    )
}
export const getAllRecipeRej = (msg) => {
    return (
        {
            type: "GET_ALL_RECIPE_REJ",
            message: msg
        }
    )
}
export const deleteRecipeRej = (msg) => {
    return (
        {
            type: "DELETE_RECIPE_REJ",
            message: msg
        }
    )
}
export const getRecipe = (data) => {
    return (
        {
            type: "GET_RECIPE_SUC",
            payload: data
        }
    )
}
export const getRecipeRej = (msg) => {
    return (
        {
            type: "GET_RECIPE_REJ",
            message: msg
        }
    )
}
export const updateRecipe = () => {
    return (
        {
            type: "UPDATE_RECIPE_SUC",
        }
    )
}
export const updateProductRej = (msg) => {
    return (
        {
            type: "UPDATE_RECIPE_REJ",
            message: msg
        }
    )
}
// middleware

export const getallrecipeAsync = () => {
    return async (dispatch) => {
        try {
            let res = await getDocs(collection(db, "recipes"));
            let result = [];
            res.forEach(doc => {
                const data = doc.data();
                result.push(data);
            })
            dispatch(getAllRecipe(result));
        }
        catch (error) {
            dispatch(getAllRecipeRej(error.message))
        }
    }
}

export const addNewRecipeAsync = (data) => {
    return async (dispatch) => {
        try {
            await setDoc(doc(db, "recipes", `${data.id}`), data);
            dispatch(addNewRecipe(data));
        }
        catch (error) {
            dispatch(addNewRecipeRej(error.message))
        }
    }
}
export const deleteRecipeAsync = (id) => {
    return async (dispatch) => {
        try {
            await deleteDoc(doc(db, "recipes", `${id}`));
            dispatch(getallrecipeAsync());
        }
        catch (error) {
            dispatch(deleteRecipeRej(error.message))
        }
    }
}
export const getRecipeAsync = (id) => {
    return async (dispatch) => {
        try {
            let res = await getDoc(doc(db, "recipes", `${id}`))
            dispatch(getRecipe(res.data()))
        } catch (error) {
            dispatch(getRecipeRej(error.message))
        }
    }
}

export const updateRecipeAsync = (data) => {
    return async (dispatch) => {
        try {
            await updateDoc(doc(db, "recipes", `${data.id}`), data)
            dispatch(updateRecipe())
        } catch (error) {
            dispatch(getRecipeRej(error.message))
        }

    }
}


