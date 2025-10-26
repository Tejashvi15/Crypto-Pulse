import { cn } from "../../../lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "p-3 rounded-lg bg-zinc-800 border border-gray-600 focus:ring-2 focus:ring-yellow-400 w-full",
        className
      )}
      {...props}
    />
  );
}
