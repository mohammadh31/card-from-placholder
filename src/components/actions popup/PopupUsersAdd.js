import useAxios from "axios-hooks";
import { Col, Form, Row } from "react-bootstrap";
import Popup from "reactjs-popup";
import Loading from "../Loading";

const PopupUsersAdd = () => {
  const [
    { data: postData, isLoading: postLoading, error: postError },
    executePost,
  ] = useAxios({
    url: `https://jsonplaceholder.typicode.com/users`,
    method: "POST",
  });
  function addData() {
    executePost({
      data: {
        ...postData,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  if (postLoading) {
    return (
      <div>
        <Loading />
      </div>
    );
  }
  if (postError) {
    return <div className="fw-bold fs-1 bg-danger">Error</div>;
  }
  return (
    <Popup
      className=""
      contentStyle={{
        backgroundColor: "#212529",
        border: "3px solid #3f7489",
        borderRadius: "20px",
        overflow: "hidden",
      }}
      trigger={
        <button className="button-1 fw-bold text-light">Add user</button>
      }
      modal
      nested
    >
      {(close) => (
        <Row className="add-popup d-flex justify-content-center p-3">
          <Row className="d-flex justify-content-end">
            <button
              className="close-popup-button fw-bold text-light"
              onClick={close}
            ></button>
          </Row>
          <Row className="d-flex justify-content-center">
            <h4 className="title py-1 text-light text-center fw-bold">
              Create new user
            </h4>
          </Row>
          <Row className="content text-light fw-bold my-3 py-2">
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicBody">
              <Form.Label>Body comment</Form.Label>
              <Form.Control type="text" placeholder="Comment" />
            </Form.Group>
          </Row>
          <Row className="actions d-flex justify-content-end">
            <Col xs="6" className="d-flex justify-content-end">
              <button
                className="button-1 fw-bold text-light mx-3"
                onClick={addData}
              >
                Add user
              </button>
              <button
                className="button-1 fw-bold text-light"
                onClick={() => {
                  console.log("Popup closed");
                  close();
                }}
              >
                Close
              </button>
            </Col>
          </Row>
        </Row>
      )}
    </Popup>
  );
};
export default PopupUsersAdd;
