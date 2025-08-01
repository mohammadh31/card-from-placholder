import React from "react";
import { QueryClient, QueryClientProvider } from "react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import CardsList from "./components/CardsList";
import Comments from "./components/Comments";
import UsersList from "./components/UsersList";
import Footer from "./components/Footer";
import "animate.css";
import HomePage from "./components/HomePage";

const queryClient = new QueryClient();

function App() {
  return (
    <div className="hero-section">
      <QueryClientProvider client={queryClient}>
        <NavigationBar />
        <div>
          <Router>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/posts" element={<CardsList />} />
              <Route path="/usersList" element={<UsersList />} />
              <Route path="/posts/:id/comments" element={<Comments />} />
              {/* <Route path="/users/:id/posts" element={<Card />} /> */}
            </Routes>
          </Router>
        </div>
        <Footer />
      </QueryClientProvider>
    </div>
  );
}

export default App;
