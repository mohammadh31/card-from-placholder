import useAxios from "axios-hooks";
import { Col, Container, Row } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Loading from "./Loading";
import PopupCommentEdit from "./actions popup/PopupCommentEdit";
import PopupCommentAdd from "./actions popup/PopupCommentAdd";

const Comments = () => {
  const { id } = useParams();

  // Get data
  const [{ data: getData, loading: getLoading, error: getError }, refetch] =
    useAxios(`https://jsonplaceholder.typicode.com/posts/${id}/comments/`);

  // Put data
  const [{ data: putData, loading: putLoading, error: putError }, executePut] =
    useAxios(
      {
        url: `https://jsonplaceholder.typicode.com/comments/${id}`,
        method: "PUT",
      },
      { manual: true }
    );

  // Patch data
  const [
    { data: patchData, loading: patchLoading, error: patchError },
    executePatch,
  ] = useAxios(
    {
      url: `https://jsonplaceholder.typicode.com/comments/${id}`,
      method: "PATCH",
    },
    { manual: true }
  );

  // Delete data
  const [
    { data: deleteData, loading: deleteLoading, error: deleteError },
    executeDelete,
  ] = useAxios(
    {
      url: `https://jsonplaceholder.typicode.com/comments/${id}`,
      method: "DELETE",
    },
    { manual: true }
  );
  const [
    { data: postData, loading: postLoading, error: postError },
    executePost,
  ] = useAxios(
    {
      url: `https://jsonplaceholder.typicode.com/comments`,
      method: "POST",
    },
    { manual: true }
  );
  function replacedData() {
    executePut({
      data: {
        ...putData,
        updatedAt: new Date().toISOString(),
      },
    });
  }
  function updatedData() {
    executePatch({
      data: {
        ...patchData,
        updatedAt: new Date().toISOString(),
      },
    });
  }
  function deletedData(event) {
    event.preventDefault();
    executeDelete({
      data: {
        ...deleteData,
        updatedAt: new Date().toISOString(),
      },
    });
  }
  function postedData() {
    executePost({
      data: {
        ...postData,
        updatedAt: new Date().toISOString(),
      },
    });
  }

  if (getLoading || putLoading || patchLoading || deleteLoading || postLoading)
    return (
      <div>
        <Loading />
      </div>
    );
  if (getError || putError || patchError || deleteError || postError)
    return (
      <div className="fw-bold fs-1 bg-danger">
        Error <button onClick={refetch}>Refetch</button>
      </div>
    );

  return (
    <Container className="menu">
      <Row className="comment-button d-flex justify-content-center">
        <Col xs="5" className="d-flex justify-content-end">
          <PopupCommentAdd postedData={postedData} getData={getData} />
        </Col>
        <Col xs="5" className="d-flex justify-content-start">
          <button
            type="reset"
            className="button-1 fw-bold text-light"
            onClick={updatedData}
          >
            Update comments
          </button>
        </Col>
      </Row>
      <Row className="comment d-flex justify-content-center">
        {getData.map((comm) => {
          return (
            <Row key={comm.id} className="d-flex justify-content-center my-2">
              <Row className="detail  d-flex justify-content-center p-3">
                <Row>
                  <div className="d-flex justify-content-between">
                    <p className="">{comm.postId}</p>
                  </div>
                  <h5 className="title">Name: {comm.name}</h5>
                  <p className="email">Email: {comm.email}</p>
                  <p className="body">Body: {comm.body}</p>
                </Row>
                <Row className="d-flex flex-row justify-content-end">
                  <button
                    type="submit"
                    className="button-1 fw-bold text-light mx-3"
                    onClick={deletedData}
                  >
                    Delete
                  </button>
                  <PopupCommentEdit replacedData={replacedData} />
                </Row>
              </Row>
            </Row>
          );
        })}
      </Row>
    </Container>
  );
};
export default Comments;
