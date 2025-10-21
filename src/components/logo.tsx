import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={cn("h-8 w-8", className)}
    >
      <path
        fill="hsl(var(--primary))"
        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
      />
      <path
        fill="hsl(var(--primary-foreground))"
        transform="scale(0.8) translate(3, 3)"
        d="M12 5.52l1.45 2.94 3.24.47-2.35 2.28.55 3.23L12 12.45l-2.89 1.52.55-3.23-2.35-2.28 3.24-.47L12 5.52M12 2l-2.76 5.59-6.24.91 4.52 4.39-1.07 6.21L12 16.11l5.55 2.91-1.07-6.21 4.52-4.39-6.24-.91L12 2z"
      />
    </svg>
  );
}
