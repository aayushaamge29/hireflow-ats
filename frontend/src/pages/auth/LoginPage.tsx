import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useNavigate } from "react-router-dom";

import { loginSchema } from "@/lib/validations/auth";

import { z } from "zod";

import AuthCard from "@/components/shared/AuthCard";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import { useLogin } from "@/hooks/useLogin";

import { useAuth } from "@/context/AuthContext";

type FormValues = z.infer<
  typeof loginSchema
>;

export default function LoginPage() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const mutation = useLogin();

  const form = useForm<FormValues>({
    resolver:
      zodResolver(loginSchema),
  });

  const onSubmit = async (
    values: FormValues
  ) => {
    try {
      const response =
        await mutation.mutateAsync(
          values
        );

      login(
        response.token,
        response.user
      );

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AuthCard title="Login">
      <form
        onSubmit={form.handleSubmit(
          onSubmit
        )}
        className="space-y-4"
      >
        <Input
          placeholder="Email"
          {...form.register("email")}
        />

        <Input
          type="password"
          placeholder="Password"
          {...form.register(
            "password"
          )}
        />

        <Button
          className="w-full"
          type="submit"
        >
          Login
        </Button>
      </form>
    </AuthCard>
  );
}