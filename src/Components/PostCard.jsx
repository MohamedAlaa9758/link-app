import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input } from "@heroui/react";
import Comment from "./Card/Comment";
import PostCardBody from "./Card/PostCardBody";
import PostCardFooter from "./Card/PostCardFooter";
import PostCardHeader from "./Card/PostCardHeader";
import { useContext, useState } from "react";
import { creatCommentApi, getPostCommentsApi } from "../Services/commentServicwes";
import { AuthContext } from "../Context/AuthContext";
import DropDownAction from "./DropDownComment";
import CreatPost from "./CreatPost";
import DropDownPost from "./DropDownPost";
import CommentForm from "./Card/CommentForm";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../main";
export default function PostCard({ post, commentLimte, callback }) {
  const [comentConttent, setComentConttent] = useState("");
  const [comments, setComments] = useState(post.comments || []);
  const [loading, setLoading] = useState(false);
  const [isUpdata, setIsUpdata] = useState(false);

  async function getPostComments() {
    const response = await getPostCommentsApi(post.id);
    setComments(response.comments);
  }
  const { userData } = useContext(AuthContext);

  // async function creatComment(e) {
  //   e.preventDefault();
  //   setLoading(true);
  //   const respones = await creatCommentApi(comentConttent, post.id);
  //   if (respones?.data.message) {
  //     await getPostComments();
  //     await callback();
  //     setComentConttent("");
  //   }
  //   setLoading(false);
  // }
  let { mutate: createComment, isPending } = useMutation({
    mutationKey: ["create-comment"],
    mutationFn: () => creatCommentApi(comentConttent, post.id),
    onSuccess: async (data) => {
      await getPostComments();
      await queryClient.invalidateQueries(["posts"]);
      setComentConttent("");
    },
  });

  return (
    <>
      {isUpdata ? (
        <CreatPost callback={callback} isUpdata={isUpdata} setIsUpdata={setIsUpdata} post={post} />
      ) : (
        <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5 overflow-hidden">
          <div className="w-full h-16 flex items-center  justify-between ">
            <PostCardHeader photo={post.user.photo} name={post.user.name} date={post.createdAt} />
            {userData._id === post.user._id && (
              <>
                <DropDownPost setIsUpdata={setIsUpdata} postId={post.id} callback={callback} />
              </>
            )}
          </div>
          <PostCardBody body={post.body} image={post.image} />
          <PostCardFooter postId={post?.id} commentNum={comments?.length} />
          <CommentForm creatComment={createComment} comentConttent={comentConttent} setComentConttent={setComentConttent} loading={isPending} />
          {/* <CommentForm creatComment={creatComment} comentConttent={comentConttent} setComentConttent={setComentConttent} loading={loading} /> */}
          <div className="bg-gray-100 -mx-3 -mb-3 px-4">
            {comments?.length > 0 &&
              comments
                .slice(0, commentLimte)
                .map((comment) => (
                  <Comment callback={getPostComments} comment={comment} postId={post.id} postUserId={post.user._id} key={comment._id} />
                ))}
          </div>
        </div>
      )}
    </>
  );
}
