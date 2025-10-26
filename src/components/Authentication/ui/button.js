import { cn } from "../../../lib/utils";

export function Button({ className, ...props }) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-lg font-semibold bg-yellow-400 text-black hover:bg-yellow-500 transition",
        className
      )}
      {...props}
    />
  );
}
