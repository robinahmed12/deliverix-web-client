"use client";

import { useState } from "react";
import type { DemoAccount } from "./demo-accounts";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface DemoAccountsPickerProps {
  accounts: readonly DemoAccount[];
  onSelect: (account: DemoAccount) => void;
  disabled?: boolean;
}

export function DemoAccountsPicker({
  accounts,
  onSelect,
  disabled,
}: DemoAccountsPickerProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        type="button"
        variant="outline"
        className="h-11 w-full justify-between rounded-md border-[#0D6366]/30 bg-white px-3.5 font-semibold text-[#0D6366] shadow-none hover:border-[#0D6366] hover:bg-[#26CFBB]/10 hover:text-[#0F393B] focus-visible:border-[#0D6366] focus-visible:ring-[#26CFBB] dark:border-[#0D6366]/30 dark:bg-white dark:hover:bg-[#26CFBB]/10"
        disabled={disabled}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="demo-account-list"
      >
        Use a demo account
        <ChevronDown className="size-4 motion-safe:transition-transform group-aria-expanded/button:rotate-180" aria-hidden="true" />
      </Button>

      <div id="demo-account-list" hidden={!open} className="mt-3">
        <p className="px-3.5 py-2 text-sm text-[#0D6366]">
          Choose an account to fill in the email and password.
        </p>
        <ul className="divide-y divide-[#0D6366]/15" role="list">
          {accounts.map((account) => (
            <li key={account.email}>
              <button
                type="button"
                onClick={() => onSelect(account)}
                className="flex w-full cursor-pointer flex-col gap-1 rounded-sm px-3.5 py-3 text-left transition-colors hover:bg-[#26CFBB]/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0D6366] disabled:cursor-default disabled:opacity-60"
                disabled={disabled}
              >
                <span className="text-sm font-semibold">{account.role}</span>
                <span className="text-sm break-all text-[#0D6366]">{account.email}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
