"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { subscribeAction } from "../actions/subscribe";
import { newsletterSchema, type NewsletterInput } from "../schemas/newsletter.schema";

export function NewsletterForm() {
  const [pending, startTransition] = useTransition();
  const [coupon, setCoupon] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: NewsletterInput) =>
    startTransition(async () => {
      const res = await subscribeAction(values);
      if (!res.success) {
        toast.error(res.error);
        return;
      }
      setCoupon(res.data?.couponCode ?? null);
      toast.success("You're subscribed!");
      reset();
    });

  if (coupon) {
    return (
      <code role="status" className="text-sm font-mono tabular-nums">
        You're in! Use code{" "}
        <span className="rounded bg-primary px-2 py-0.5 font-semibold text-primary-foreground">
          {coupon}
        </span>{" "}
        at checkout.
      </code>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          aria-label="Email address"
          aria-invalid={!!errors.email}
          className="h-11 bg-white/60 caret-primary"
          {...register("email")}
        />
        <Button
          type="submit"
          disabled={pending}
          className="h-11 px-6"
        >
          {pending ? "Subscribing..." : "Subscribe"}
        </Button>
      </div>
      {errors.email && (
        <p role="alert" className="mt-2 text-xs text-rose-400">
          {errors.email.message}
        </p>
      )}
    </form>
  );
}