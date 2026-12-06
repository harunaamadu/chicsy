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
      <p role="status" className="text-sm">
        You're in! Use code{" "}
        <span className="rounded bg-gold px-2 py-0.5 font-semibold text-gold-foreground">
          {coupon}
        </span>{" "}
        at checkout.
      </p>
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
          className="h-11 border-white/20 bg-white/10 text-brand-foreground placeholder:text-brand-foreground/50"
          {...register("email")}
        />
        <Button
          type="submit"
          disabled={pending}
          className="h-11 bg-gold px-6 text-gold-foreground hover:bg-gold/90"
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