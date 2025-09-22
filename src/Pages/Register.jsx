import { Button, Input, Select, SelectItem } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { sendRegisterData } from "../Services/authServices";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/signupSchema.js";

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  const {
    handleSubmit,
    register,
    formState: { errors, touchedFields },
  } = useForm({
    defaultValues: {
      name: "Ahmed",
      email: "Ahmed@gmail.com",
      password: "Ahmed@123",
      rePassword: "Ahmed@123",
      dateOfBirth: "02/02/2000",
      gender: "male",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onabort",
  });
  const navigate = useNavigate();

  async function singup(userdata) {
    setLoading(true);
    const respones = await sendRegisterData(userdata);
    if (respones.message) {
      navigate("/login");
    } else {
      setApiError(respones.error);
    }
    setLoading(false);
  }

  return (
    <>
      <div className="flex flex-col bg-white shadow-2xl rounded-2xl min-w-md py-10 px-6">
        <h1 className="text-2xl text-center mb-5">Register Now</h1>
        <form onSubmit={handleSubmit(singup)} className="flex flex-col gap-3">
          <Input
            isInvalid={Boolean(errors.name && touchedFields.name)}
            errorMessage={errors.name?.message}
            variant="bordered"
            {...register("name")}
            label="Name"
            type="text"
          />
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
          <Input
            isInvalid={Boolean(errors.rePassword && touchedFields.rePassword)}
            errorMessage={errors.rePassword?.message}
            variant="bordered"
            {...register("rePassword")}
            label="Cofirm Password"
            type="Password"
          />
          <div className="flex gap-3">
            <Input
              isInvalid={Boolean(
                errors.dateOfBirth && touchedFields.dateOfBirth
              )}
              errorMessage={errors.dateOfBirth?.message}
              variant="bordered"
              {...register("dateOfBirth")}
              label="DateOfBirth"
              type="date"
            />
            <Select
              isInvalid={Boolean(errors.gender && touchedFields.gender)}
              errorMessage={errors.gender?.message}
              {...register("gender")}
              variant="bordered"
              label="Select Your Gender"
            >
              <SelectItem key={"male"}>Male</SelectItem>
              <SelectItem key={"feMale"}>FeMale</SelectItem>
            </Select>
          </div>
          <Button isLoading={loading} type="submit" className="mt-2">
            Register
          </Button>
          <div>
            If You have Accont please {" "}
            <Link to={"/login"} className="text-blue-500">
              Sign in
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
