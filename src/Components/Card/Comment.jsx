import React, { useContext, useState } from "react";
import PostCardHeader from "./PostCardHeader";
import { AuthContext } from "../../Context/AuthContext";
import DropDownComment from "../DropDownComment";
import { updateCommentApi } from "../../Services/commentServicwes";
import CommentForm from "./CommentForm";

export default function Comment({ comment, postUserId, callback, postId }) {
  const { userData } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [newContent, setNewContent] = useState(comment.content);
  const [loading, setLoading] = useState(false);
  async function handleUpdate() {
    setLoading(true);
    const response = await updateCommentApi(comment._id, newContent);
    if (response?.message) {
      await callback();
      setIsEditing(false);
    }
    setLoading(false);
  }

  return (
    <>
      {isEditing ? (
        <CommentForm
          newContent={newContent}
          isEditing={isEditing}
          loadingUpdate={loading}
          handleUpdate={handleUpdate}
          setIsEditing={setIsEditing}
          updateComment={setNewContent}
        />
      ) : (
        <>
          <div className="w-full h-16 flex items-center  justify-between ">
            <PostCardHeader photo={comment.commentCreator.photo} name={comment.commentCreator.name} date={comment.createdAt} />
            {userData._id === comment.commentCreator._id && userData._id === postUserId && (
              <DropDownComment callback={callback} setIsEditing={setIsEditing} commentId={comment._id} postId={postId} />
            )}
          </div>
          <p className="p-4">{comment.content}</p>
        </>
      )}
    </>
  );
}
