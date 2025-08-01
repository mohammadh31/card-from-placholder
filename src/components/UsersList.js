import Users from "./Users";
import { Col, Row } from "react-bootstrap";
import PopupUsersAdd from "./actions popup/PopupUsersAdd";
import useAxios from "axios-hooks";
import Loading from "./Loading";
import { useParams } from "react-router-dom";

const UsersList = () => {
  const { id } = useParams();
  const [{ data: getData, loading: getLoading, error: getError }, refetch] =
    useAxios({
      url: `https://jsonplaceholder.typicode.com/users`,
      method: "GET",
    });

  const [
    { data: patchData, loading: patchLoadin, error: patchError },
    executePatch,
  ] = useAxios(
    {
      url: `https://jsonplaceholder.typicode.com/users/${id}`,
      method: "PATCH",
    },
    {
      manual: true,
    }
  );

  function updatedData() {
    executePatch({
      data: {
        ...patchData,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  if (patchLoadin || getLoading) {
    return (
      <div className="menu">
        <Loading />
      </div>
    );
  }
  if (patchError || getError) {
    return (
      <div className="menu fw-bold fs-1 bg-danger">
        Error <button onClick={refetch}>Refetch</button>
      </div>
    );
  }

  return (
    <div
      //  to={`/usersList`}
      className="menu"
    >
      <Row className="user-button d-flex justify-content-center">
        <Col xs="5">
          <PopupUsersAdd />
        </Col>
        <Col xs="5" className="d-flex justify-content-start">
          <button
            type="reset"
            className="button-1 fw-bold text-light"
            onClick={updatedData}
          >
            Update users
          </button>
        </Col>
      </Row>
      <Row className="users-menu mt-4">
        <Users getData={getData} />
      </Row>
    </div>
  );
};
export default UsersList;
