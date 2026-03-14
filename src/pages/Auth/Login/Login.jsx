import React, { useContext } from 'react'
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
import { AuthContext } from '../../../Context/AuthContext';


const API_URL = "https://route-posts.routemisr.com/users/signin"

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().regex(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/, "Invalid Password"),

})

export default function Register() {
  const [errorMassege, setError] = useState();
  const [succMassege, setSucc] = useState();

  const navigate = useNavigate();
  const { saveUserToken } = useContext(AuthContext);


  let timeOutId;

  const { handleSubmit, register, formState: { errors, isValid, isSubmitting } } = useForm({
    mode: "onChange",
    resolver: zodResolver(loginSchema)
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
      setSucc('login folaaa')
      setTimeout(() => {
        navigate("/");
      }, 2000);

      console.log("token befor save:", res.data.data.token);

      saveUserToken(res.data.data.token)

    } catch (error) {
      console.log(error);
      setError(error.response.data.error)

      if (error.response?.status === 409) {
        setError("This account already exists.");
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };



  useEffect(() => {
    return () => {
      clearTimeout(timeOutId)
    }
  }, []);

  return (
    <section className='py-20  min-h-screen bg-gradient-to-r from-purple-700 via-indigo-500 to-purple-900'>
      <div className='max-w-100 md:max-w-1/2 lg:max-w-1/3  mx-auto text-black space-y-3'>
        <h1 className="text-4xl  text-center p-4">*Login*</h1>
        {succMassege && <Alert color={'success'} title={` ${succMassege} `} />}
        {errorMassege && <Alert color={'danger'} title={` ${errorMassege} `} />}
        <form
          onSubmit={handleSubmit(submitForm)}
          className='p-12 bg-secondary-100 shadow-lg rounded flex flex-col gap-4'>
          <Input label="Email" type="email" variant="bordered" {...register("email")} />
          {errors.email && (<p className="text-red-500">{errors.email.message}</p>)}
          <Input label="Password" type="Password" variant="bordered" {...register("password")} />
          {errors.password && (<p className="text-red-500">{errors.password.message}</p>)}


          {errors.gender && (<p className="text-red-500">{errors.gender.message}</p>)}
          <Button type="submit" color="secondary" isDisabled={!isValid} isLoading={isSubmitting}>Login</Button>
          <Link className="text-blue-800 font-bold" to={"/auth/register"}>Create a new Account ..</Link>
        </form>
      </div>
    </section>
  )
}