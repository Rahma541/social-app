import { Card, CardBody } from '@heroui/react'
import AppCardHeader from '../shared/AppCardeHeader/AppCardHeader'
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from '../Service/Comment.Server';

import { MdDeleteOutline } from "react-icons/md";
import { jwtDecode } from "jwt-decode";
import UpdateComment from './UpdateComment';
import { useState } from 'react';
import { FaEdit } from 'react-icons/fa';


export default function CommentCard({ comment }) {
  const [isEditing, setIsEditing] = useState(false);


  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: () => deleteComment(comment.post, comment._id),
    onSuccess: () => {
      queryClient.invalidateQueries(["post-comments", comment.post]);
    },
  });
  const token = localStorage.getItem("userToken");
  const decoded = token ? jwtDecode(token) : null;


  return (
    <>
      <Card className=''>
        <AppCardHeader user={{ ...comment.commentCreator, createdAt: comment.createdAt }} />
        <CardBody className="flex  w-full justify-between gap-4 border-t border-gray-100 ">

          <p className="text-gray-700 font-semibold text-lg">
            {comment.content}
          </p>
          <div className='flex gap-3'>
            {decoded?.user === comment.commentCreator?._id && (
              <MdDeleteOutline
                onClick={() => {
                  mutate()
                  console.log("delete clicked")
                }}
                className="text-gray-400 text-xl cursor-pointer hover:text-red-500" />
            )}
            <FaEdit
              onClick={() => setIsEditing(true)}
              className="text-gray-400 text-xl cursor-pointer hover:text-indigo-800"
            /></div>
        </CardBody>
        {isEditing && (
          <UpdateComment
            postID={comment.post}
            comment={comment}
            close={() => setIsEditing(false)}
          />
        )}
      </Card>
    </>
  )
}
