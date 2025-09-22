import * as zod from "zod";

export const schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is Required")
      .min(3, "Name is at least 3 carcter")
      .max(20, "Name is at most 20 carcter"),

    email: zod
      .string()
      .nonempty("Email is Required ")
      .regex(/^\S+@\S+\.\S+$/, "Email is Invald"),

    password: zod
      .string()
      .nonempty("Password is Required ")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/,
        "Paspassword is Invald"
      ),
    rePassword: zod.string().nonempty("Repassword is Required "),

    dateOfBirth: zod.coerce.date("date is required").refine((value) => {
      const userAge = value.getFullYear();
      const now = new Date().getFullYear();
      const diif = now - userAge;
      return diif >= 18;
    }, "age must be more than 17 "),

    gender: zod.string().nonempty("gender is Required "),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Password and rePassword ont match",
  });
