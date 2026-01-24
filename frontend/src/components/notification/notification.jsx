// toastHelper.js
import { toast } from "@/hooks/use-toast";

/**
 * --------------------------------
 * TOAST HELPERS (React)
 * --------------------------------
 * Provides reusable toast notifications
 * Glassmorphism UI style
 *
 * Usage:
 *   import { toastSuccess, toastError } from '@/helpers/toastHelper';
 *   toastSuccess("User deleted", "The user was successfully deleted.");
 *   toastError("Error", "Failed to delete user.");
 */

// Success toast (Green glass UI)
export const toastSuccess = (title, description) => {
  toast({
    title,
    description,
    className: `
      bg-emerald-500/10
      backdrop-blur-2xl
      border border-emerald-400/30
      text-emerald-300
      shadow-2xl
      rounded-2xl
    `,
  });
};

// Error toast (Red glass UI)
export const toastError = (title, description) => {
  toast({
    title,
    description,
    className: `
     bg-red-500/10 backdrop-blur-2xl border border-red-400/30 text-red-300 shadow-2xl rounded-2xl
    `,
  });
};
