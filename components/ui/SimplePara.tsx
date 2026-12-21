import { cn } from "@/helpers/merge-helper";
import { ReactNode } from "react";

const SimplePara = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        `text-black-light max-w-2xl mx-auto text-base font-serif ${className}`,
      )}
    >
      {children}
    </p>
  );
};

export default SimplePara;
