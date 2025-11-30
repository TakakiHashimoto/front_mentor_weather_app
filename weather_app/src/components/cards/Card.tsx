import React, { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  title: string;
  chidrenClassName?: string;
};

function Card({ children, title, chidrenClassName }: Props) {
  // children means whatever you put between this Card components
  return (
    <div className="p-4 rounded-xl bg-zinc-700 shadow-md shadow-gray-500/50 flex flex-col gap-4">
      <h2 className="text-2xl font-semibold"> {title} </h2>
      <div className={chidrenClassName}>{children}</div>
    </div>
  );
}

export default Card;
