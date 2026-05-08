"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

function Select({
  className,
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "h-10 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground outline-none ring-ring focus:ring-2",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

function SelectItem({ className, ...props }: React.ComponentProps<"option">) {
  return <option className={cn(className)} {...props} />;
}

export { Select, SelectItem };
