"use client";

import { ReactNode } from "react";
import { SessionProvider as Provider } from "next-auth/react";

interface Props {
  children: ReactNode;
}

function SessionProvider({ children }: Props) {
  return <Provider>{children}</Provider>;
}

export default SessionProvider;
