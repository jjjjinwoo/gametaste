import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden transition-all duration-200",
        hover &&
          "hover:border-[rgba(0,224,255,0.6)] hover:shadow-[0_0_20px_rgba(0,224,255,0.15)]",
        className,
      )}
      style={{
        background: "#0f0f2e",
        border: "1px solid rgba(0, 224, 255, 0.2)",
      }}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn("p-4", className)}
      style={{ borderBottom: "1px solid rgba(0, 224, 255, 0.15)" }}
    >
      {children}
    </div>
  );
}

export function CardBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("p-4", className)}>{children}</div>;
}
