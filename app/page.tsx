"use client";

import { Button } from "@/components/ui/button";
import Hero from "./_components/Hero";
import Header from "./_components/Header";
import { useKindeBrowserClient } from "@kinde-oss/kinde-auth-nextjs";
import { useEffect } from "react";

export default function Home() {
  const { user } = useKindeBrowserClient();
  useEffect(() => {
    console.log(user, "User");
  }, [user]);
  return (
    <div>
      <Header />
      <Hero />
    </div>
  );
}
