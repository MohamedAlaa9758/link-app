import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSinglePostApi } from "../Services/postsServices";
import PostCard from "../Components/PostCard";
import LoadingScreen from "../Components/LoadingScreen";

export default function PostDetails() {
  let { id } = useParams();
  const [post, setPost] = useState(null);

  async function getPost() {
    const response = await getSinglePostApi(id);
    if (response.message) {
      setPost(response.post);
    }
  }
  useEffect(() => {
    getPost();
  }, []);
  return (
    <>
      <div className="w-4/6 lg:w-1/2 mx-auto">
        {post ? (
          <PostCard post={post} commentLimte={post.comments.length} />
        ) : (
          <LoadingScreen />
        )}
      </div>
    </>
  );
}
