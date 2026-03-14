import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { Card, CardBody, Textarea, Button, Image } from "@heroui/react";
import { CiImageOn } from "react-icons/ci";
import { updatePost } from "../Service/Post.service";



const MAX_CHAR = 255;

const postSchema = z.object({
  body: z
    .string()
    .min(1, "Post body is required")
    .max(MAX_CHAR, `Maximum ${MAX_CHAR} characters allowed`),
  image: z.any().optional()
});

export default function UpdatePost({ post, close }) {

  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isInvalid },
    reset
  } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      body: post.body,
      image: null
    }
  });

  const [imagePreview, setImagePreview] = useState(post.image || null);

  const fileInputRef = useRef();

  const watchedContent = watch("body");

  const { mutate, isPending } = useMutation({
    mutationFn: (data) => updatePost(post._id, data),

    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ["all-posts"] });
      queryClient.invalidateQueries({ queryKey: ["user-posts"] });

      close();
    }
  });

  function handleClickIcon() {
    fileInputRef.current.click();
  }

  function handleChangeImage(e) {

    const file = e.target.files[0];

    if (!file) return;

    const preview = URL.createObjectURL(file);

    setImagePreview(preview);
  }

  function handleRemoveImage() {

    setImagePreview(null);

    fileInputRef.current.value = "";
  }

  function cancelPost() {
    reset();
    setImagePreview(null);
    close();
  }

  function onSubmit(data) {
  console.log("form data:", data);
    const formData = new FormData();

    formData.append("body", data.body);

    if (fileInputRef.current.files[0]) {
      formData.append("image", fileInputRef.current.files[0]);
    }

    mutate(formData);
  }

  return (

    <Card className="w-full max-w-100 md:max-w-1/2 mx-auto mt-6">

      <CardBody>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Textarea */}
          <div className="relative">

            <Textarea
              placeholder="Update your post..."
              maxLength={MAX_CHAR}
              {...register("body")}
              isInvalid={!!errors.body}
              errorMessage={errors.body?.message}
            />

            <Button
              isIconOnly
              variant="fade"
              className="absolute top-0 end-0"
              onClick={handleClickIcon}
            >
              <CiImageOn />
            </Button>

            <div className="text-right text-sm text-gray-500 mt-1">
              {watchedContent?.length || 0}/{MAX_CHAR}
            </div>

          </div>

          {/* Upload */}
          <div className="flex items-center gap-4">

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleChangeImage}
              hidden
            />

          </div>

          {/* Image Preview */}
          {imagePreview && (

            <div className="relative w-fit mx-auto mt-3">

              <Image src={imagePreview} alt="preview" />

              <Button
                isIconOnly
                color="secondary"
                radius="full"
                size="sm"
                className="absolute top-2 right-2 z-10"
                onClick={handleRemoveImage}
              >
                x
              </Button>

            </div>

          )}

          {/* Buttons */}
          <div className="flex justify-end">

            <Button
              type="button"
              isDisabled={isPending}
              className="me-4"
              onClick={cancelPost}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              color="primary"
              isLoading={isPending}
              isDisabled={isPending || isInvalid}
            >
              Update
            </Button>

          </div>

        </form>

      </CardBody>

    </Card>
  );
}