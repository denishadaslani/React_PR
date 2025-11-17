import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signOutAsync } from '../../services/action/autentication';
import './Header.css'

function Header() {

  const { user } = useSelector(state => state.authReducer);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(signOutAsync())
  }

  return (
    <Navbar className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/">Recipe</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text>

            {user && <Link to={"/Addrecipe"} className='btn btn-success'>Add Recipe</Link>}



            {!user ? (
              <Link className="btn btn-warning" to="/signIn">SignIN</Link>
            ) : (
              <div className="d-flex align-items-center"><span>{user.email}</span>
                <button className="btn btn-danger mx-2" onClick={handleLogout}>Logout</button></div>
            )}
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;