import { Card, CardHeader, CardBody, CardFooter, Divider, Image } from "@heroui/react";
import { FaComment, FaShare, FaThumbsUp } from "react-icons/fa";
import CommentCard from "../CommentCard/CommentCard";
import { Link, } from "react-router-dom";
import CommentForm from "../CommentCard/CommentForm";
import AppCardHeader from "../shared/AppCardeHeader/AppCardHeader";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../Service/Post.service";
import { useContext, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import UpdatePost from "./UpdatePost";

export default function PostsCard({ post, isDetails }) {
  const user = post.user;
  console.log(user);
  const postHasImage = !!post.image;
  const firstComment = post.topComment;

  const queryClient = useQueryClient();
  const { userId: LoggedUserId } = useContext(AuthContext);
  const { mutate: deleteMutate } = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-posts"] })
      queryClient.invalidateQueries({ queryKey: ["all-posts"] });
    },
    onError: () => {
      console.log("Delete failed");
    }
  });

  function handleDelete(postId) {
    deleteMutate(postId);
  }


  const [isEditingId, setIsEditingId] = useState(false);


  return (
    <Card fullWidth={true}>
      <AppCardHeader
        isPost={true}
        LoggedUserId={LoggedUserId}
        onDelete={() => handleDelete(post._id)}
        onUpdate={() => setIsEditingId((true))}
        user={{ ...post.user, createdAt: post.createdAt }}
        postId={post._id} />

      <Divider />
      <CardBody>
        <p>{post.body}</p>
        {postHasImage &&
          <Image
            alt="heroui logo"
            height={400}
            radius="sm"
            src={post.image}
            width={"100%"}
            className="object-cover"
          />}
      </CardBody>
      <Divider />
      <CardFooter className="flex justify-between">
        <button className="flex flex-col items-center"><FaThumbsUp /> <span>{post.likesCount}</span></button>
        <button className="flex flex-col items-center"><FaComment /> <span>{post.commentsCount}</span></button>
        <button className="flex flex-col items-center"><FaShare /> <span>{post.sharesCount}</span></button>
      </CardFooter>
      <CommentForm postId={post._id} />
      {firstComment && < CommentCard comment={firstComment} />}

      {isDetails && post.comments?.map((comment) => (
        <CommentCard key={comment._id} comment={comment} />
      ))};
      {!isDetails && post.commentsCount > 0 && (
        <Link
          to={`/post-details/${post._id}`}
          className="text-blue-500 p-3" >View all comments </Link>
      )};

      {isEditingId && (
        <UpdatePost
          post={post}
          close={() => setIsEditingId(false)}
        />
      )}

    </Card>
  )
}



