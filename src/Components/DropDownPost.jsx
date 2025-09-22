import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Spinner } from "@heroui/react";
import React, { useState } from "react";
import { deletePostApi } from "../Services/postsServices";

export default function DropDownPost({ callback, postId ,setIsUpdata}) {
  const [loading, setLoading] = useState(false);
  async function deletePost(postId) {
    setLoading(true);

    const response = await deletePostApi(postId);
    if (response.message) {
      await callback();
    }
    setLoading(false);
  }
 
  return (
    <>
      {loading ? (
        <Spinner />
      ) : (
        <Dropdown>
          <DropdownTrigger>
            <svg
              className="cursor-pointer outline-0 w-16"
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b0b0b0"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <circle cx={12} cy={12} r={1} />
              <circle cx={19} cy={12} r={1} />
              <circle cx={5} cy={12} r={1} />
            </svg>
          </DropdownTrigger>
          <DropdownMenu aria-label="Static Actions">
            <DropdownItem key="edit" onClick={() => setIsUpdata(true)}>
              Edit
            </DropdownItem>
            <DropdownItem
              onClick={() => {
                deletePost(postId);
              }}
              key="delete"
              className="text-danger"
              color="danger"
            >
              Delete
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      )}
    </>
  );
}
