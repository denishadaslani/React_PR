import { useDispatch, useSelector } from "react-redux";
import { Card } from "react-bootstrap";
import { deleteRecipeAsync, getallrecipeAsync } from "../../services/action/RecipeAction";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Button } from "react-bootstrap";

const Home = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handelDelete = (id) => {
        dispatch(deleteRecipeAsync(id));
    };

    const handelEdit = (id) => {
        navigate(`/editrecipe/${id}`);
    };

    useEffect(() => {
        dispatch(getallrecipeAsync());
    }, [])

    const { Recipes } = useSelector(state => state);    

    return (
        <>
            <h1>Recipe Book</h1>
            {
                Recipes && Recipes.length > 0  ?(
                Recipes.map((v, i) => (
                    <Card style={{ width: '18rem' }}>
                        <Card.Img variant="top" src={v.img} />
                        <Card.Body>
                            <Card.Title>{v.pname}</Card.Title>
                            <Card.Text>
                                {v.pdesc}
                            </Card.Text>
                            <Card.Text>
                                {v.price}
                            </Card.Text>
                            <Card.Text>
                                {v.category}
                            </Card.Text>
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
                ))
            ):(
                <h1>No Data Found</h1>
            )
            }
        </>
    )
}
export default Home;