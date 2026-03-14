import { Alert, Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { RadioGroup, Radio } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { } from "framer-motion/client";
import { useEffect, useState } from 'react'
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";


const API_URL = "https://route-posts.routemisr.com/users/signup"

const registerSchema = z.object({
  name: z.string().nonempty("Name Required").min(3, "Min 3 chars").max(15, "Max 15 chars"),
  email: z.string().email("Invalid email"),
  password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/, "Invalid Password"),
  rePassword: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/, "Invalid Password"),
  dateOfBirth: z.coerce.date().refine(function (val) {
    return new Date().getFullYear() - val.getFullYear() >= 16
      ? true
      : false;
  }, "Age must be above 16")
    .transform(function (date) {
      return `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`;
    }),

  gender: z.enum(["male", "female"], {
    errorMap: () => ({ message: "Gender is Required" }),
  }),
})
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

export default function Register() {
  const [errorMassege, setError] = useState();
  const [succMassege, setSucc] = useState();

  const navigate = useNavigate();
  let timeOutId;
  const { handleSubmit, register, formState: { errors, isValid, isSubmitting } } = useForm({
    mode: "onChange",
    resolver: zodResolver(registerSchema)
  });
  async function submitForm(data) {
    console.log("submited", data);
    try {
      const res = await axios.request({
        method: 'post',
        url: API_URL,
        data: data,
      })
      console.log(res);
      setSucc('Register folaaa')
      setTimeout(() => {
        navigate("/auth/login");
      }, 2000);

    } catch (error) {
      console.log(error);
      setError(error.response.data.error)

      if (error.response?.status === 409) {
        setError("This account already exists.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    };
    useEffect(() => {
      return () => {
        clearTimeout(timeOutId)
      }
    }, []);
  };

  return (
    <section className='py-20  min-h-screen bg-gradient-to-r from-purple-700 via-indigo-500 to-purple-900'>
      <div className='max-w-100 md:max-w-1/2 lg:max-w-1/3  mx-auto text-black space-y-3'>
        <h1 className="text-4xl  text-center p-4">*Register*</h1>
        {succMassege && <Alert color={'success'} title={` ${succMassege} `} />}
        {errorMassege && <Alert color={'danger'} title={` ${errorMassege} `} />}
        <form
          onSubmit={handleSubmit(submitForm)}
          className='p-12 bg-secondary-100 shadow-lg rounded flex flex-col gap-4'>
          <Input label="Name" type="text" variant="bordered" {...register("name")}
          />

          {errors.name && (<p className="text-red-500">{errors.name.message} </p>)}

          <Input label="Email" type="email" variant="bordered" {...register("email")} />
          {errors.email && (<p className="text-red-500">{errors.email.message}</p>)}
          <Input label="Password" type="Password" variant="bordered" {...register("password")} />
          {errors.password && (<p className="text-red-500">{errors.password.message}</p>)}
          <Input label="Confirm Password" type=" Password" variant="bordered" {...register("rePassword")} />
          {errors.rePassword && (<p className="text-red-500">{errors.rePassword.message}</p>)}

          <Input label="Date of Birth" type="date" variant="bordered" {...register("dateOfBirth")} />
          {errors.dateOfBirth && (<p className="text-red-500">{errors.dateOfBirth.message}</p>)}

          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="female"
              {...register("gender")}
            />
            Female
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              value="male"
              {...register("gender")}
            />
            Male
          </label>

          {errors.gender && (<p className="text-red-500">{errors.gender.message}</p>)}

          <Button type="submit" color="secondary" isDisabled={!isValid} isLoading={isSubmitting}>Register</Button>
          <Link className="text-blue-800 font-bold" to={"/auth/login"}>Already have an Account ..</Link>
        </form>

      </div>
    </section>
  )
}
