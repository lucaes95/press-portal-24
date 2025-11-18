"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { logoutAction } from "@/app/auth/logout/action";

const UserMenu = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    await logoutAction();   // cancella il cookie sul server
    router.push("/");       // vai in home
    router.refresh();       // forza il refresh del layout
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger>
        Hello, User !
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <DropdownMenuItem
          asChild
          onSelect={() => setOpen(false)}
        >
          <Link href="/my-article">
            My Articles
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          asChild
          onSelect={() => setOpen(false)}
        >
          <Link href="/my-article/write-article">
            Write Article
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          asChild
          onSelect={() => setOpen(false)}
        >
          <Link href="/auth/new-password">
            Modify Password
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

<DropdownMenuItem
  onSelect={async (event) => {
    event.preventDefault();
    setOpen(false);
    await logout();
  }}
>
  Logout
</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;

