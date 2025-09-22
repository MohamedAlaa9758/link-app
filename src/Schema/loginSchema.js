import * as zod from "zod";

export const schema = zod.object({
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
});
