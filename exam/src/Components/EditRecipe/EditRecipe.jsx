import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/esm/Container';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/esm/Button';
import { useEffect, useState } from 'react';
import { getRecipeAsync, updateRecipeAsync } from '../../services/action/RecipeAction';
import { useNavigate, useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux'

const EditRecipe = () => {

    const { id } = useParams();
    const { Recipe, isUpdated } = useSelector(state => state.RecipeReducer);
    const [error, setError] = useState({});

    const initialState = {
        id: '',
        rname: '',
        rdesc: '',
        img: '',
        price: '',
        category: ''
    }

    const [inputForm, setInputForm] = useState(initialState);


    const navigate = useNavigate();
    const dispatch = useDispatch();

    const Handelchange = (e) => {
        const { name, value } = e.target;
        setInputForm({
            ...inputForm,
            [name]: value
        })
    }

    const Handelsubmit = (e) => {
        if (!validate()) {
            e.preventDefault();
            dispatch(updateRecipeAsync(inputForm));
            navigate('/');
        }
    }

    useEffect(() => {
        if (isUpdated) {
            navigate('/');
        }
    }, [isUpdated])

    useEffect(() => {
        if (Recipe) {
            setInputForm(Recipe);
        }
    }, [Recipe])

    useEffect(() => {
        dispatch(getRecipeAsync(Number(id)));
    }, [id]);




    const validate = () => {
        let err = {};
        if (!inputForm.rname.trim()) err.pname = 'recipe Name is required';
        if (!inputForm.rdesc.trim()) err.desc = 'recipe Description is required';
        if (!inputForm.img.trim()) err.img = 'recipe Image URL is required';
        if (!inputForm.price.trim()) err.price = 'recipe Price is required';
        if (!inputForm.category.trim()) err.category = 'recipe Category is required';

        setError(err);
        return Object.keys(err).length !== 0;
    }

    return (
        <>

            <h1 className='align-center'>Edit Recipe Form</h1>

            <Container className='mt-5'>
                <Form onSubmit={Handelsubmit}>
                    <Form.Group as={Row} className="mb-3" controlId="formPlaintextEmail">
                        <Form.Label column sm="2">
                            Recipe Name
                        </Form.Label>
                        <Col sm="6">
                            <Form.Control type='text' onChange={Handelchange} name='rname' value={inputForm.rname} placeholder="Recipe Name" />
                            {error.rname && <div className="text-danger mt-1">{error.rname}</div>}
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 mt-3" controlId="formPlaintextEmail">
                        <Form.Label column sm="2">
                            Recipe Description
                        </Form.Label>
                        <Col sm="6">
                            <Form.Control type='text' name='rdesc' onChange={Handelchange} value={inputForm.rdesc} placeholder="Recipe Description" />
                            {error.rdesc && <div className="text-danger mt-1">{error.rdesc}</div>}
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 mt-3" controlId="formPlaintextEmail">
                        <Form.Label column sm="2">
                            Recipe Image
                        </Form.Label>
                        <Col sm="6">
                            <Form.Control type='text' name='img' onChange={Handelchange} value={inputForm.img} placeholder="Recipe Image" />
                            {error.img && <div className="text-danger mt-1">{error.img}</div>}
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3 mt-3" controlId="formPlaintextEmail">
                        <Form.Label column sm="2">
                            Recipe price:
                        </Form.Label>
                        <Col sm="6">
                            <Form.Control type='text' name='price' onChange={Handelchange} value={inputForm.price} placeholder="Recipe price" />
                            {error.price && <div className="text-danger mt-1">{error.price}</div>}
                        </Col>
                    </Form.Group>

                    <Form.Group as={Row} className="mb-3" controlId="brand">
                        <Form.Label column sm="2">Category Type:</Form.Label>
                        <Col sm="6">
                            <Form.Select
                                name='category'
                                value={inputForm.category}
                                onChange={Handelchange}
                            >
                                <option value="">Select Category</option>
                                {['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'].map((v, i) => (
                                    <option key={i} value={v}>{v}</option>
                                ))}
                            </Form.Select>
                            {error.category && <div className="text-danger mt-1">{error.category}</div>}
                        </Col>
                    </Form.Group>

                    <Button variant="success" type="submit" style={{ marginLeft: '25%' }}>
                        Submit
                    </Button>

                </Form>
            </Container>


        </>
    )
}
export default EditRecipe;