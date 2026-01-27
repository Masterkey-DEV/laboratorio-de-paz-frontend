import React from "react";

type sectionProps = {
  children: React.ReactNode;
};

export function Section({ children }: sectionProps) {
  return (
    <section className="mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-[90%] xl:w-[95%]">
      {children}
    </section>
  );
}
