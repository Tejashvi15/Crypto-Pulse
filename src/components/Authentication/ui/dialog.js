import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";

export function Dialog({ open, onOpenChange, children, title, description }) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        
        <DialogPrimitive.Overlay className="fixed inset-0 bg-black/60 z-[1000]" />
        
        <DialogPrimitive.Content
          className="fixed top-[50%] left-[50%] w-[90%] max-w-lg 
                     translate-x-[-50%] translate-y-[-50%] rounded-xl 
                     bg-zinc-900 p-6 text-white shadow-lg z-[1001]"
        >
          {title && <DialogPrimitive.Title className="text-lg font-semibold">{title}</DialogPrimitive.Title>}
          {description && <DialogPrimitive.Description className="text-sm text-gray-400 mb-4">{description}</DialogPrimitive.Description>}
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
