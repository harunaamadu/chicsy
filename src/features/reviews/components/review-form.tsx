"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import { createReviewAction } from "../actions/create-review";
import {
  REVIEW_AUTH_ERROR,
  reviewSchema,
  type ReviewInput,
} from "../schemas/review.schema";

export function ReviewForm({ productId }: { productId: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    reset,
    watch,
    formState: { errors },
  } = useForm<ReviewInput>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { productId, rating: 0, title: "", body: "" },
  });

  const rating = watch("rating");

  const onSubmit = (values: ReviewInput) =>
    startTransition(async () => {
      const res = await createReviewAction(values);

      if (!res.success) {
        if (res.error === REVIEW_AUTH_ERROR) {
          toast.error(res.error, {
            action: {
              label: "Sign in",
              onClick: () =>
                router.push(
                  `/sign-in?callbackUrl=${encodeURIComponent(location.pathname)}`,
                ),
            },
          });
          return;
        }
        for (const [field, messages] of Object.entries(res.fieldErrors ?? {})) {
          if (messages?.[0])
            setError(field as keyof ReviewInput, { message: messages[0] });
        }
        toast.error(res.error);
        return;
      }

      toast.success("Thanks for your review!");
      reset({ productId, rating: 0, title: "", body: "" });
      router.refresh();
    });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-xl border p-5"
    >
      <h3 className="font-semibold text-xl">Write a review</h3>

      <Field data-invalid={!!errors.rating}>
        <FieldLabel>Your rating</FieldLabel>
        <FieldContent>
          <div role="radiogroup" aria-label="Rating" className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n} star${n > 1 ? "s" : ""}`}
                onClick={() => setValue("rating", n, { shouldValidate: true })}
                className="rounded p-0.5 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Star
                  className={cn(
                    "size-7 transition-colors",
                    n <= rating
                      ? "fill-amber-400 text-amber-300"
                      : "text-muted-foreground/40",
                  )}
                />
              </button>
            ))}
          </div>
        </FieldContent>
        {errors.rating && <FieldError>{errors.rating.message}</FieldError>}
      </Field>

      <Field data-invalid={!!errors.title}>
        <FieldLabel htmlFor="review-title">Title (optional)</FieldLabel>
        <FieldContent>
          <Input
            id="review-title"
            aria-invalid={!!errors.title}
            {...register("title")}
          />
        </FieldContent>
        {errors.title && <FieldError>{errors.title.message}</FieldError>}
      </Field>

      <Field data-invalid={!!errors.body}>
        <FieldLabel htmlFor="review-body">Your review</FieldLabel>
        <FieldContent>
          <Textarea
            id="review-body"
            rows={4}
            aria-invalid={!!errors.body}
            {...register("body")}
          />
        </FieldContent>
        {errors.body && <FieldError>{errors.body.message}</FieldError>}
      </Field>

      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="px-6"
      >
        {pending ? "Submitting..." : "Submit review"}
      </Button>
    </form>
  );
}
