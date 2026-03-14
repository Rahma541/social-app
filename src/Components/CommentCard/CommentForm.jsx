import { Button, Input } from '@heroui/react'
import { IoSend } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createComment } from '../Service/Comment.Server';


export default function CommentForm({ postId }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      content: ""
    }
  });

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: addComment,
    onSuccess: (data) => {
      alert("Comment added successfully");
      reset();
      console.log(data);

    },

    onError: (error) => {
      console.log("Error adding comment", error);
    }
  });

  async function addComment(data) {
    const payload = {
      content: data.content,

    };
    console.log('click');
    const x = await createComment(payload, postId);
    console.log(x);
    queryClient.invalidateQueries(["post-comments", postId]);
    console.log("comment added", payload);
  }


  return (
    <div>
      <form onSubmit={handleSubmit(mutate)} className="p-2 flex gap-x-3 items-center">
        <div className="w-full p-4">
          <Input
            className="w-full"
            placeholder="Enter your comment"
            type="text"
            {...register("content", {
              required: "Comment is required",
              minLength: {
                value: 3,
                message: "Comment must be at least 3 characters"
              },
              maxLength: {
                value: 200,
                message: "Comment must be less than 200 characters"
              }
            })}
          />
          {errors.content && (
            <p className="text-red-500 text-sm">
              {errors.content.message}
            </p>
          )}
        </div>

        <Button isDisabled={isPending} isIconOnly aria-label="Send" color="secondary" type="submit" variant="shadow">
          <IoSend />
        </Button>
      </form>
    </div>
  )
}
