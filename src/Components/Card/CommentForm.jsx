import { Button, Input } from "@heroui/react";
import React from "react";

export default function CommentForm({
  loading,
  loadingUpdate,
  setComentConttent,
  comentConttent,
  handleUpdate,
  creatComment,
  newContent,
  setIsEditing,
  isEditing,
  updateComment,
}) {
  return (
    <>
      <div className="flex gap-2 my-2">
        {isEditing ? (
          <Input value={newContent} onChange={(e) => updateComment(e.target.value)} variant="bordered" placeholder="Comment...." />
        ) : (
          <Input value={comentConttent} onChange={(e) => setComentConttent(e.target.value)} variant="bordered" placeholder="Comment...." />
        )}
        {isEditing ? (
          <div className="flex gap-1">
            <Button onPress={() => setIsEditing(false)}>cancel</Button>{" "}
            <Button type="button" isLoading={loadingUpdate} disabled={newContent?.length < 2} onPress={handleUpdate} color="primary">
              Edit comment
            </Button>
          </div>
        ) : (
          <Button isLoading={loading} disabled={comentConttent?.length < 2} onPress={() => creatComment()} color="primary">
            Add Comment
          </Button>
        )}
      </div>
    </>
  );
}
