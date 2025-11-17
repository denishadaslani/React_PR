// import { useDispatch, useSelector } from "react-redux";
// import { Card } from "react-bootstrap";
// import { deleteRecipeAsync, getallrecipeAsync } from "../../services/action/RecipeAction";
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router";
// import { Button } from "react-bootstrap";
// import './Home.css'

// const Home = () => {
//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     const [filterCategory, setFilterCategory] = useState("");
//     const [sortPrice, setSortPrice] = useState(""); 

//     useEffect(() => {
//         dispatch(getallrecipeAsync());
//     }, [dispatch]);

//     const handelDelete = (id) => {
//         dispatch(deleteRecipeAsync(id));
//     };

//     const handelEdit = (id) => {
//         navigate(`/editrecipe/${id}`);
//     };

//     const { Recipes } = useSelector(state => state.RecipeReducer);

//     const filteredRecipes = (Recipes && Recipes.length > 0)
//         ? Recipes.filter(r => !filterCategory || r.category === filterCategory)
//         : [];

//     const finalRecipes = (() => {
//         if (!sortPrice) return filteredRecipes.slice(); 
//         const list = filteredRecipes.slice();
//         list.sort((a, b) => {
//             const pa = Number(a.price) || 0;
//             const pb = Number(b.price) || 0;
//             return sortPrice === "asc" ? pa - pb : pb - pa;
//         });
//         return list;
//     })();

//     return (
//         <>
//             <h1>Recipe Book</h1>
//             <select
//                 value={filterCategory}
//                 onChange={(e) => setFilterCategory(e.target.value)}
//                 style={{ padding: "6px 10px", marginBottom: "10px" }}
//             >
//                 <option value="">Filter by Category</option>
//                 <option value="Breakfast">Breakfast</option>
//                 <option value="Lunch">Lunch</option>
//                 <option value="Dinner">Dinner</option>
//                 <option value="Snack">Snack</option>
//                 <option value="Dessert">Dessert</option>
//             </select>

//             <button
//                 onClick={() => setFilterCategory("")}
//                 style={{ marginLeft: "10px", padding: "6px 10px", borderRadius: "6px" }}
//             >
//                 Clear
//             </button>
          
//             <select
//                 value={sortPrice}
//                 onChange={(e) => setSortPrice(e.target.value)}
//                 style={{ padding: "6px 10px", marginLeft: "10px" }}
//             >
//                 <option value="">Sort by Price</option>
//                 <option value="asc">Price - Low to High</option>
//                 <option value="desc">Price - High to Low</option>
//             </select>

//             {
//                 finalRecipes && finalRecipes.length > 0 ? (
//                     finalRecipes.map((v, i) => (
//                         <Card key={v.id || i} style={{ width: '18rem' }}>
//                             <Card.Img variant="top" src={v.img} />
//                             <Card.Body>
//                                 <Card.Title>{v.pname}</Card.Title>
//                                 <Card.Text>{v.rdesc}</Card.Text>
//                                 <Card.Text>{v.price}</Card.Text>
//                                 <Card.Text>{v.category}</Card.Text>
//                             </Card.Body>

//                             <Button
//                                 variant="danger"
//                                 size="sm"
//                                 onClick={() => handelDelete(v.id)}
//                             >
//                                 Delete
//                             </Button>

//                             <Button
//                                 variant="primary"
//                                 size="sm"
//                                 onClick={() => handelEdit(v.id)}
//                             >
//                                 Edit
//                             </Button>
//                         </Card>
//                     ))
//                 ) : (
//                     <h1>No Data Found</h1>
//                 )
//             }
//         </>
//     );
// };

// export default Home;

import { useDispatch, useSelector } from "react-redux";
import { Card } from "react-bootstrap";
import { deleteRecipeAsync, getallrecipeAsync } from "../../services/action/RecipeAction";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "react-bootstrap";
import './Home.css'

const Home = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [filterCategory, setFilterCategory] = useState("");
    const [sortPrice, setSortPrice] = useState(""); 

    useEffect(() => {
        dispatch(getallrecipeAsync());
    }, [dispatch]);

    const handelDelete = (id) => {
        dispatch(deleteRecipeAsync(id));
    };

    const handelEdit = (id) => {
        navigate(`/editrecipe/${id}`);
    };

    const { Recipes } = useSelector(state => state.RecipeReducer);

    const filteredRecipes = (Recipes && Recipes.length > 0)
        ? Recipes.filter(r => !filterCategory || r.category === filterCategory)
        : [];

    const finalRecipes = (() => {
        if (!sortPrice) return filteredRecipes.slice();
        const list = filteredRecipes.slice();
        list.sort((a, b) => {
            const pa = Number(a.price) || 0;
            const pb = Number(b.price) || 0;
            return sortPrice === "asc" ? pa - pb : pb - pa;
        });
        return list;
    })();

    return (
        <>
            <h1>Recipe Book</h1>

            <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                style={{ padding: "6px 10px", marginBottom: "10px" }}
            >
                <option value="">Filter by Category</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
                <option value="Dessert">Dessert</option>
            </select>

            <button
                onClick={() => setFilterCategory("")}
                style={{ marginLeft: "10px", padding: "6px 10px", borderRadius: "6px" }}
            >
                Clear
            </button>

            <select
                value={sortPrice}
                onChange={(e) => setSortPrice(e.target.value)}
                style={{ padding: "6px 10px", marginLeft: "10px" }}
            >
                <option value="">Sort by Price</option>
                <option value="asc">Price - Low to High</option>
                <option value="desc">Price - High to Low</option>
            </select>

            {
                finalRecipes && finalRecipes.length > 0 ? (
                    <div className="recipe-grid">
                        {finalRecipes.map((v, i) => (
                            <Card key={v.id || i} style={{ width: '18rem' }}>
                                <Card.Img variant="top" src={v.img} />
                                <Card.Body>
                                    <Card.Title>{v.pname}</Card.Title>
                                    <Card.Text>{v.rdesc}</Card.Text>
                                    <Card.Text>{v.price}</Card.Text>
                                    <Card.Text>{v.category}</Card.Text>
                                </Card.Body>

                                <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() => handelDelete(v.id)}
                                >
                                    Delete
                                </Button>

                                <Button
                                    variant="primary"
                                    size="sm"
                                    onClick={() => handelEdit(v.id)}
                                >
                                    Edit
                                </Button>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <h1>No Data Found</h1>
                )
            }
        </>
    );
};

export default Home;
