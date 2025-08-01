import React from "react";
import { Col, Form, Row } from "react-bootstrap";
import Popup from "reactjs-popup";

const PopupPostAdd = () => {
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
        <button className="button-1 fw-bold text-light">Add new post</button>
      }
      modal
      nested
    >
      {(close) => (
        <Row className="creat-popup d-flex justify-content-center p-3">
          <Row className="d-flex justify-content-end">
            <button
              className="close-popup-button fw-bold text-light"
              onClick={close}
            ></button>
          </Row>
          <Row className="d-flex justify-content-center">
            <h4 className="title py-1 text-light text-center fw-bold">
              Create new comment
            </h4>
          </Row>
          <Row className="content text-light fw-bold my-3 py-2">
            <Form.Group className="mb-3" controlId="formBasicName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicBody">
              <Form.Label>Body post</Form.Label>
              <Form.Control
                type="text"
                placeholder="Post"
                className="post-input"
              />
            </Form.Group>
          </Row>
          <Row className="actions d-flex justify-content-end">
            <Col xs="" className="d-flex justify-content-end">
              <button
                className="button-1 fw-bold text-light mx-3"
                // onClick={replacedData}
              >
                Edit post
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
export default PopupPostAdd;
