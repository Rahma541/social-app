import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardBody, Textarea, Image, Button, Alert } from "@heroui/react";
import { CiImageOn } from "react-icons/ci";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createPost } from "../Service/Post.service";

const MAX_CHAR = 255;

const postSchema = z.object({
  body: z
    .string()
    .min(1, "Post body is required")
    .max(MAX_CHAR, `Maximum ${MAX_CHAR} characters allowed`),
  image: z.any().optional(),
});

export default function CreatePostForm() {
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isInvalid }, reset,
  } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      body: "",
      image: null,
    },
  });

  const [imagePreview, setImagePreview] = useState("");

  const watchedContent = watch("body");

  const fileInputRef = useRef();
  function handleClickIcon() {
    console.log("click");
    fileInputRef.current.click()
  }
  function handleRemoveImage() {
    setImagePreview(null);
    fileInputRef.current.value = "";
    URL.revokeObjectURL(imagePreview);
  }
  function handleChangeImage() {
    console.log("Changed", fileInputRef.current.files[0]);

    const images = fileInputRef.current.files;
    const image = URL.createObjectURL(images[0]);

    setImagePreview(image);
  }

  function cancelPost() {
    setImagePreview(null);
    reset();
  }

  const onSubmit = async (data) => {
    // console.log("Submitting:", data);
    // console.log(inputFileRef.current.files[0]);

    const formData = new FormData();

    if (data.body) {
      formData.append("body", data.body);
    }

    if (fileInputRef.current.value) {
      formData.append("image", fileInputRef.current.files[0]);
    }

    const response = await createPost (formData);
    console.log(response);
  };

  const { mutate, isPending } = useMutation({
    mutationFn: onSubmit,

    onSuccess: () => {
      toast.success("Post added successfully");
      cancelPost();
      queryClient.invalidateQueries({ queryKey: ["user-posts"] })
      queryClient.invalidateQueries({ queryKey: ["all-posts" ]})
    },
    onError: function (error) {
      toast.error("Something went wrong", error.response.data.error);
    }
  });
  return (
    <Card className="w-full max-w-100 md:max-w-1/2 mx-auto mt-6">
      <CardBody>

        <form onSubmit={handleSubmit(mutate)} className="space-y-4">

          {/* Textarea */}
          <div className="relative">
            <Textarea
              placeholder="What's on your mind?"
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

          {/* Upload Icon */}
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
          {imagePreview &&
            <div className="relative w-fit mx-auto mt-3">
              <Image
                src={imagePreview}
                alt="preview"
              />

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
            </div>}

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
              Post
            </Button>
          </div>

        </form>

      </CardBody>
    </Card>
  );
}