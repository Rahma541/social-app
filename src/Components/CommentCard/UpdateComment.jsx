
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateComment } from "../Service/Comment.Server";
import { useForm } from "react-hook-form";
import { Button, Input } from "@heroui/react";
import { IoSend } from "react-icons/io5";

export default function UpdateComment({ comment, close }) {

    const { register, handleSubmit } = useForm({
        defaultValues: {
            content: ""
        }
    });

    const queryClient = useQueryClient();
    const { mutate } = useMutation({
        mutationFn: (data) => updateComment(comment.post, comment._id, { content: data.content }),
        onSuccess: () => {
            queryClient.invalidateQueries(["post-comments"]);
            close();
        }
    });


    function onSubmit(data) {
        mutate(data);
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mt-2">
            <div className="w-full p-4">
                <Input
                    className="w-full"
                    placeholder="Enter your comment"
                    type="text"
                    defaultValue={comment.content}
                    {...register("content", {
                        required: "Comment is required",
                        minLength: {
                            value: 3,
                            message: "Comment must be at least 3 characters",
                        },
                        maxLength: {
                            value: 200,
                            message: "Comment must be less than 200 characters",
                        },
                    })}
                />

            </div>

            <Button isIconOnly aria-label="Send" color="secondary" type="submit" variant="shadow">
                <IoSend />
            </Button>

        </form>
    );
}