import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { sendLoginData } from "../Services/authServices";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/loginSchema.js";
import { AuthContext } from "../Context/AuthContext.jsx";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      email: "Ahmed@gmail.com",
      password: "Ahmed@123",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onabort",
  });
  const navigate = useNavigate();
  const { setIsLoggIn } = useContext(AuthContext);

  async function singup(userdata) {
    setLoading(true);
    const respones = await sendLoginData(userdata);
    if (respones.message) {
      localStorage.setItem("token", respones.token);
      setIsLoggIn(respones.token);
      navigate("/");
    } else {
      setApiError(respones.error);
    }
    setLoading(false);
  }

  return (
    <>
      <div className="flex flex-col bg-white shadow-2xl rounded-2xl min-w-md py-10 px-6">
        <h1 className="text-2xl text-center mb-5">Login Now</h1>
        <form onSubmit={handleSubmit(singup)} className="flex flex-col gap-3">
          <Input
            isInvalid={Boolean(errors.email && touchedFields.email)}
            errorMessage={errors.email?.message}
            variant="bordered"
            {...register("email")}
            label="Email"
            type="email"
          />
          <Input
            isInvalid={Boolean(errors.password && touchedFields.password)}
            errorMessage={errors.password?.message}
            variant="bordered"
            {...register("password")}
            label="Password"
            type="password"
          />
          <Button isLoading={loading} type="submit" className="mt-2">
            Login
          </Button>
          <div>
            If You havent Accont please{" "}
            <Link to={"/register"} className="text-blue-500">
              Sign up
            </Link>{" "}
          </div>
          {apiError && (
            <span className="text-center text-red-500">{apiError}</span>
          )}
        </form>
      </div>
    </>
  );
}
