import { Container, Row } from 'react-bootstrap';
import Explore0 from '/src/img/e1.png';
import Explore1 from '/src/img/e2.png';
import Explore2 from '/src/img/e3.png';
import Explore3 from '/src/img/e4.png';
import Explore4 from '/src/img/e5.png';

const Explore = () => {
    return (
        <div>
            <h1 style={{ textAlign: "center" }} className='py-3'>EXPLORE MORE</h1>
            <Container>
                <Row>
                    <div className="explore-img py-3 d-flex">
                        <div className="col-2">
                            <img src={Explore0} alt="" />
                        </div>

                        <div className="col-2">
                            <img src={Explore1} alt="" />
                        </div>

                        <div className="col-2">
                            <img src={Explore2} alt="" />
                        </div>

                        <div className="col-2">
                            <img src={Explore3} alt="" />
                        </div>

                        <div className="col-2">
                            <img src={Explore4} alt="" />
                        </div>

                    </div>

                </Row>
            </Container>
        </div>
    )
};

export default Explore;
