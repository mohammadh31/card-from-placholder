// import useAxios from "axios-hooks";
import { Col, Container, Row } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";
import PopupUserEdit from "./actions popup/PopupUserEdit";
import useAxios from "axios-hooks";

const Users = ({ getData }) => {
  const { id } = useParams();
  const [{ data: deleteData }, executeDelete] = useAxios(
    {
      url: `https://jsonplaceholder.typicode.com/users/${id}`,
      method: "DELETE",
    },
    {
      manual: true,
    }
  );
  const [{ data: putData }, executePut] = useAxios(
    {
      url: `https://jsonplaceholder.typicode.com/users/${id}`,
      method: "PUT",
    },
    {
      manual: true,
    }
  );

  function deletedData(event) {
    event.preventDefault();
    executeDelete({
      data: {
        ...deleteData,
        updatedAt: new Date().toISOString(),
      },
    });
  }
  function replacedData() {
    executePut({
      data: {
        ...putData,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  return (
    <Container>
      <Link to={`/users`}>
        <Row className="d-flex justify-content-evenly users">
          {getData.map((use) => (
            <div key={use.id} className="user-card card-style p-3 my-2">
              <Row className="d-flex justify-content-start">
                <Col xs="12" className=" ">
                  <h3 className="name">{use.name}</h3>
                  <h6 className="username">username : {use.username}</h6>
                  <h6 className="email">email : {use.email}</h6>
                  <h6 className="address">address : {use.address.city}</h6>
                  <h6 className="phone">phone : {use.phone}</h6>
                  <h6 className="website">website : {use.website}</h6>
                  <h6 className="address">address : {use.company.name}</h6>
                </Col>
              </Row>
              <Row className="d-flex flex-row justify-content-end">
                <button
                  type="submit"
                  className="button-1 fw-bold text-light mx-3"
                  onClick={deletedData}
                >
                  Delete
                </button>
                <PopupUserEdit replacedData={replacedData} />
              </Row>
            </div>
          ))}
        </Row>
      </Link>
    </Container>
  );
};
export default Users;
