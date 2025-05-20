import { ReactNode } from "react";

export default function Glow({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-auto h-auto inline-flex items-start justify-start py-0.5 text-white">
      {/* Underlying Gradient Div*/}
      <div className="animate-tilt from-white via-main-200 to-main-500 absolute h-full w-full rounded-lg bg-gradient-to-br blur" />
      {/* Our Main Div --- We use relative here so it shows above the gradient div*/}
      <div className="bg-background relative inline-block w-auto h-auto rounded-lg overflow-hidden p-0">
        {children}
      </div>
    </div>
  );
}
