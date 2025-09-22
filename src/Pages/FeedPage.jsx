import { useState } from "react";
import PostCard from "../Components/PostCard";
import { getAllPostsApi } from "../Services/postsServices";
import LoadingScreen from "../Components/LoadingScreen";
import CreatPost from "../Components/CreatPost";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@heroui/react";

export default function FeedPage() {
  // const [latestPostId, setLatestPostId] = useState(null);
  let {
    data: posts,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: getAllPostsApi,
    select: (data) => data?.data.posts,
  });
  


  return (
    <>
      {isError && (
        <div className="text-center text-3xl">
          <h2>{error.message}</h2>
          <Button onPress={refetch}>try agin</Button>
        </div>
      )}

      <div className="w-full sm:w-2/3 md:w-1/2  mx-auto">
        <CreatPost callback={refetch} />

        {isLoading ? <LoadingScreen /> : posts?.map((post) => <PostCard callback={refetch} key={post.id} post={post} commentLimte={1} />)}
      </div>
    </>
  );
}
