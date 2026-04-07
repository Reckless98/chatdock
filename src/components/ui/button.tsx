import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4",
  {
    defaultVariants: {
      size: "default",
      variant: "default",
    },
    variants: {
      size: {
        default: "h-11 px-5",
        icon: "h-11 w-11",
        lg: "h-12 px-6 text-sm",
        sm: "h-9 px-4 text-xs",
      },
      variant: {
        default: "bg-primary text-primary-foreground shadow-[0_14px_30px_rgba(109,74,255,0.22)] hover:-translate-y-0.5",
        ghost: "bg-transparent text-foreground hover:bg-primary/10",
        outline:
          "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/10",
        secondary:
          "bg-foreground text-background shadow-[0_14px_30px_rgba(31,22,61,0.12)] hover:-translate-y-0.5 dark:shadow-none",
      },
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild = false, className, size, variant, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ className, size, variant }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
