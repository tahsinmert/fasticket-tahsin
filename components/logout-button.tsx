"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function LogoutButton({ 
  children,
  className 
}: { 
  children?: React.ReactNode;
  className?: string;
}) {
  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <button onClick={logout} className={className}>
      {children || "Logout"}
    </button>
  );
}
