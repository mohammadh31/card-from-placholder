import { Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div>
      <Row className="background">
        <div className="overlay"></div>
      </Row>
      <h1 className="welcom fw-bolder text-light">Welcom to my Card project</h1>
      <Container>
        <Row className="all-parent text-light d-flex justify-content-center align-content-center">
          <Col className="posts-parent text-center">
            <Card className="card-style p-3 home-card">
              <Link to={"/usersList"}>
                <h1 className="text-light">Users</h1>
              </Link>
            </Card>
          </Col>
          <Col className="users-parent text-center">
            <Card className="card-style p-3">
              <Link to={"/posts"}>
                <h1 className="text-light">Posts</h1>
              </Link>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
export default HomePage;
