import { ComponentPropsWithoutRef, ElementType } from "react";

interface ContainerProps<T extends ElementType> {
  as?: T;
  className?: string;
}

export function Container<T extends ElementType = "div">({
  as,
  className = "",
  children,
  ...rest
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as || "div";
  return (
    <Component className={`mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8 ${className}`} {...rest}>
      {children}
    </Component>
  );
}
