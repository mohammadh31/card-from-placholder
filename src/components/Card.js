import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import PopupPostEdit from "./actions popup/PopupPostEdit";
import Image from "react-bootstrap/Image";

const Card = ({ photos, posts }) => {
  return (
    <Row className="card-style d-flex justify-content-center mb-5 p-3">
      <Link to={`/posts/${posts.id}/comments`} key={posts.id} className="">
        <Row className="d-flex align-content-center">
          <Col
            xs="2"
            className="d-flex justify-content-center align-items-center"
          >
            <Image
              style={{ width: "80px" }}
              src={`${photos.thumbnailUrl}`}
              // className="avatar-image"
              alt="cardPhoto"
            />
          </Col>
          <Col className="text-light">
            <h3 className="title mb-4">{posts.title}</h3>
          </Col>
          <Row className="mt-3 mx-3 text-light">
            <p className="body fs-5">{posts.body}</p>
          </Row>
        </Row>
      </Link>
      <Row className="d-flex justify-content-end">
        <button type="submit" className="button-1 mx-3 text-light fw-bold">
          Delete
        </button>
        <PopupPostEdit />
      </Row>
    </Row>
  );
};
export default Card;
