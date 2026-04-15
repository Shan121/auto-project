"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldContent,
  FieldError,
} from "@/components/ui/field";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2 } from "lucide-react";
import { signupSchema, SignupFormData } from "@/schemas/user.schema";
import { addUser } from "@/redux/features/users/userSlice";
import { RootState } from "@/redux/store";
import Asterisk from "../shared/Asterisk";

export function SignupForm() {
  const dispatch = useDispatch();
  const users = useSelector((state: RootState) => state.users.users);
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignupFormData) => {
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === data.email.toLowerCase(),
    );

    if (emailExists) {
      setError("email", {
        type: "manual",
        message:
          "This email is already registered. Please use a different email.",
      });
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
    dispatch(addUser(data));
    setShowSuccess(true);
    reset();
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (errors.email?.type === "manual") {
      clearErrors("email");
    }
    register("email").onChange(e);
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          Create Account
        </CardTitle>
      </CardHeader>
      <CardContent>
        {showSuccess && (
          <Alert className="mb-6 bg-green-50 border-green-200">
            <CheckCircle2 className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-600 font-medium">
              Account created successfully!
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="fullName">Full Name <Asterisk /></FieldLabel>
              <FieldContent>
                <Input
                  id="fullName"
                  placeholder="Your full name"
                  {...register("fullName")}
                  aria-invalid={errors.fullName ? "true" : "false"}
                  className={
                    errors.fullName
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }
                />
              </FieldContent>
              {errors.fullName && (
                <FieldError className="text-red-500 text-sm mt-1">
                  {errors.fullName.message}
                </FieldError>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="email">Email <Asterisk /></FieldLabel>
              <FieldContent>
                <Input
                  id="email"
                  type="email"
                  placeholder="Your email address"
                  {...register("email")}
                  onChange={handleEmailChange}
                  aria-invalid={errors.email ? "true" : "false"}
                  className={
                    errors.email
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }
                />
              </FieldContent>
              {errors.email && (
                <FieldError className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </FieldError>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="phone">Phone Number <Asterisk /></FieldLabel>
              <FieldContent>
                <Input
                  id="phone"
                  type="tel"
                  {...register("phone")}
                  aria-invalid={errors.phone ? "true" : "false"}
                  className={
                    errors.phone
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }
                />
              </FieldContent>
              {errors.phone && (
                <FieldError className="text-red-500 text-sm mt-1">
                  {errors.phone.message}
                </FieldError>
              )}
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password <Asterisk /></FieldLabel>
              <FieldContent>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  {...register("password")}
                  aria-invalid={errors.password ? "true" : "false"}
                  className={
                    errors.password
                      ? "border-red-500 focus-visible:ring-red-500"
                      : ""
                  }
                />
              </FieldContent>
              {errors.password && (
                <FieldError className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </FieldError>
              )}
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            className="w-full mt-4"
            disabled={isSubmitting}
            size="lg"
          >
            {isSubmitting ? "Loading..." : "Submit"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
