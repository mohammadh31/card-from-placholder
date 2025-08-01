import React, { useState, useEffect } from "react";
import axios from "axios";
import { useQuery } from "react-query";
import Card from "./Card"; // Adjust the path as needed
import { Col, Container, Row } from "react-bootstrap";
import Loading from "./Loading";
import PopupPostAdd from "./actions popup/PopupPostAdd";

const CardsList = () => {
  const fetchTodos = async (query = "") => {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    // Fetch data here and return it
    return [];
  };

  const { isLoading, Error } = useQuery({
    queryFn: () => fetchTodos(),
    queryKey: ["todos"],
  });

  const [photos, setPhotos] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const axiosData = async () => {
      const url1 = `https://jsonplaceholder.typicode.com/photos/1`;
      const url2 = `https://jsonplaceholder.typicode.com/posts/1`;
      try {
        const [photosData, postsData] = await Promise.all([
          axios.get(url1).then((res) => res.data),
          axios.get(url2).then((res) => res.data),
        ]);
        // console.log("Photos Data:", photosData);
        // console.log("Posts Data:", postsData);
        setPhotos(photosData);
        setPosts(postsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    axiosData();
  }, []);

  if (isLoading) {
    return (
      <div className="menu">
        <Loading />;
      </div>
    );
  }
  if (Error) {
    return <div className="menu">Error fetching data:", {Error}</div>;
  }

  return (
    <Container className="menu">
      <Col className="post-button d-flex justify-content-center">
        <PopupPostAdd />
      </Col>
      <Row className="posts-menu d-flex justify-content-center my-4">
        <Card photos={photos} posts={posts} />
      </Row>
    </Container>
  );
};

export default CardsList;
