import React, { useContext, useState } from "react";
import { useEffect } from "react";
import { PostContext } from "./../../Context/postContext";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Comment from '../comment/Comment';
import { Link } from "react-router-dom";
import CreateComment from './../CreateComment/CreateComment';
import CreatePost from "../CreatePost/CreatePost";



export default function Home() {
/*  let { getAllPosts } = useContext(PostContext);
  const [posts, setPosts] = useState([]);

  async function getposts() {
    let res = await getAllPosts();
    if (res.length) {
      setPosts(res);
      console.log(res);
    }
  }
  useEffect(() => {
    getposts();
  }, []);*/
  function getAllPosts() {
    return axios.get(`https://linked-posts.routemisr.com/posts?limit=50`, {
      headers: {
    token:localStorage.getItem("userToken")
  }});
  }
  let { data, isError, isLoading, error } = useQuery({
    queryKey: ["getPosts"],
    queryFn: getAllPosts
  });

  if (isError) {
    return <h3 className="text-center">{error.message}</h3>
}

  if (isLoading) {
    return (
      <>
        <div className="loader-container">
          <span className="loader"></span>
        </div>
      </>
    );
  }

  return (
    <>
      <CreatePost />
      {data?.data?.posts.map((post, i) => (
        <div
          key={i}
          className="w-full md:w-[80%] lg:w-[60%] rounded-md bg-slate-200 mx-auto p-4 mb-4 mt-4 "
        >
          <Link to={`/postdetails/${post.id} `}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <img src={post.user.photo} className="size-14 rounded-3xl" />
                <p>{post.user.name}</p>
              </div>
              <div className="text-xs text-[#333]">{post.createdAt}</div>
            </div>
            {post.body && (
              <h2 className="mb-4 text-center mt-4">{post.body}</h2>
            )}
            {post.iamge && (
              <img
                src={post.image}
                className="w-full rounded-md mt-4"
                alt={post.body}
              />
            )}
            <Comment comment={data?.data?.posts?.[0]?.comments?.[i]} showDelete={false} />
          </Link>
          <CreateComment postId={post.id} />
        </div>
      ))}
    </>
  );
}
