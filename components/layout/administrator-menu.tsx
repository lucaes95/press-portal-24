"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/app/auth/logout/action";
import { useState } from "react";

const AdministratorMenu = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    await logoutAction();
    router.refresh();
  };

  return (
    <div>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger>
          Hello, Admin !
        </DropdownMenuTrigger>

        <DropdownMenuContent>
          <DropdownMenuLabel>My Account Admin</DropdownMenuLabel>
          <DropdownMenuSeparator />

          <DropdownMenuItem
            asChild
            onSelect={() => setOpen(false)}
          >
            <Link href="/auth/register">
              Register Users
            </Link>
          </DropdownMenuItem>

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
    </div>
  );
};

export default AdministratorMenu;

