import React, { useEffect, useState } from "react";
import axios from "axios";

function FakePostList() {

  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);

  const fetchPosts = () => {

    axios.get("https://dummyjson.com/posts")
      .then(res => {
        setPosts(res.data.posts);
        setFilteredPosts(res.data.posts);
      });

  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilter = (userId) => {

    if (userId === "all") {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter(p => p.userId === Number(userId)));
    }

  };

  return (

    <div>

      <h2>Fake API Posts</h2>

      <button onClick={fetchPosts}>Refresh</button>

      <br /><br />

      <select onChange={(e) => handleFilter(e.target.value)}>

        <option value="all">All Users</option>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>

      </select>

      <ul>

        {filteredPosts.map(post => (

          <li key={post.id}>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </li>

        ))}

      </ul>

    </div>

  );

}

export default FakePostList;