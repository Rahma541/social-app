import React from 'react'
import { useParams } from 'react-router-dom'
import { getSinglePosts } from '../../Components/Service/Post.service'
import { useQuery } from '@tanstack/react-query';
import { Alert } from '@heroui/react';
import PostsCard from '../../Components/Postes/PostsCard';
import Loader from '../../Components/shared/Loder/Loader';
import { getPostComment } from '../../Components/Service/Comment.Server';
import CommentCard from '../../Components/CommentCard/CommentCard';
export default function PostDetails() {
  const { postId } = useParams();

  const { data, isLoading, error, isError, isFetching } = useQuery({
    queryKey: ["single-post", postId],
    queryFn: () => getSinglePosts(postId),

  })

  const { data: commentsData } = useQuery({
    queryKey: ["post-comments", postId],
    queryFn: () => getPostComment(postId),

  })

  // console.log({data , isLoading , error ,isError , isFetching} );
  const post = data?.data?.data?.post;
  const comments = commentsData?.data?.data?.comments


  if (isLoading) {
    return (
      <Loader />
    )
  };


  if (isError) {
    return (
      <section className='p-20  '>
        <div className="w-full max-w-100 md:max-w-1/2 mx-auto space-y-4">
          <Alert color={"danger"} title={error.response ? error.response.data.error : error.message} /></div>
      </section>)
  };
  return (
    <section className='p-20  '>
      <div className="w-full max-w-100 md:max-w-1/2 mx-auto space-y-4">
        {post && <PostsCard post={post} isDetails={true} />}
        {comments?.map((comment) => (
          <CommentCard key={comment._id} comment={comment} />
        ))} </div>
    </section>
  )
}
