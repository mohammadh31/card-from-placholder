import { Col, Container, Row } from "react-bootstrap";
import React, { useState } from "react";

const NavigationBar = () => {
  const [value, setValue] = useState();

  return (
    <div className="nav-bar">
      <Container>
        <Row className="pt-4 pb-4 d-flex justify-content-evenly align-items-center">
          <Col xs="1" lg="1">
            <a href="/" className="fs-4 fw-bold link-light">
              Home
            </a>
          </Col>
          <Col xs="8">
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              type="text"
              placeholder="Search"
              className="form-control search"
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};
export default NavigationBar;
