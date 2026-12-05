import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        gold: "rounded-[4px] bg-gradient-to-br from-[#FFD56B] to-[#FBC44B] text-[#040D1E] font-display uppercase tracking-[0.06em] text-[13px] font-bold hover:from-[#FFE599] hover:to-[#E5A932] hover:-translate-y-0.5 shadow-[0_4px_18px_rgba(251,196,75,0.4)] hover:shadow-[0_6px_24px_rgba(251,196,75,0.5)] transition-all duration-300",
        goldOutline:
          "rounded-[4px] border border-white/20 bg-white/[0.04] backdrop-blur-md text-white font-display uppercase tracking-[0.06em] text-[13px] font-semibold hover:border-[#FBC44B] hover:bg-[#FBC44B]/12 hover:text-[#FBC44B] hover:-translate-y-0.5 transition-all duration-300",
        whatsapp: "rounded-[4px] bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white font-display uppercase tracking-[0.06em] text-[13px] font-bold shadow-[0_4px_18px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 transition-all duration-300",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
        xl: "h-14 px-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
