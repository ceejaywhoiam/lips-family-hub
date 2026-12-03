import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Coins, Home, Mail, Shirt, Users, UserRoundPlus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { isBrowserSupabaseConfigured } from "@/integrations/supabase/browser-config";
import logo from "@/assets/lips-family-logo.jpg";

const navItems = [
  { label: "Home", mobileLabel: "Home", to: "/" as const, exact: true, icon: Home },
  { label: "Leadership", mobileLabel: "Leaders", to: "/leadership" as const, icon: Users },
  {
    label: "Recruitment",
    mobileLabel: "Recruit",
    to: "/recruitment" as const,
    icon: UserRoundPlus,
  },
  {
    label: "MICO Coin Selling",
    mobileLabel: "Coins",
    to: "/mico-coin-selling" as const,
    icon: Coins,
  },
  { label: "Merch", mobileLabel: "Merch", to: "/merch" as const, icon: Shirt },
  { label: "Contact Info", mobileLabel: "Contact", to: "/contact" as const, icon: Mail },
];

export function SiteHeader() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (!isBrowserSupabaseConfigured) {
      console.error("[Supabase] Staff sign-in unavailable: missing public Supabase configuration.");
      return;
    }

    void supabase.auth.getSession().then(({ data }) => setSignedIn(Boolean(data.session)));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] md:bottom-auto md:top-4 md:px-6 md:pb-0">
      <nav
        aria-label="Primary navigation"
        className="glass-nav pointer-events-auto relative mx-auto flex max-w-6xl items-center gap-2 rounded-2xl border border-white/15 p-1.5 shadow-nav md:min-h-16 md:gap-3 md:px-3"
      >
        <Link
          to="/"
          aria-label="LIPS Family home"
          className="hidden shrink-0 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
        >
          <img
            src={logo}
            alt=""
            className="h-10 w-14 rounded-lg border border-primary/20 object-cover"
          />
          <span className="hidden font-display text-sm font-black tracking-wider text-foreground lg:inline">
            LIPS
          </span>
        </Link>
        <div className="grid w-full flex-1 grid-cols-6 items-center gap-1 sm:gap-2 md:w-auto md:flex md:justify-center">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact === true }}
              className="nav-link flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-center text-[10px] leading-tight font-semibold text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-xs md:min-h-11 md:px-2 md:text-[11px] md:uppercase lg:px-3"
              activeProps={{ className: "nav-link-active", "aria-current": "page" }}
            >
              <item.icon aria-hidden="true" className="size-4 md:hidden" strokeWidth={1.8} />
              <span className="md:hidden">{item.mobileLabel}</span>
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          ))}
        </div>
        {isBrowserSupabaseConfigured ? (
          <Link
            to={signedIn ? "/inbox" : "/auth"}
            className="glass-nav nav-link absolute bottom-[calc(100%+0.5rem)] right-0 flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 px-3 py-2 text-[10px] font-semibold uppercase text-primary shadow-nav focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:static md:bg-primary/10 md:text-xs md:shadow-none"
          >
            {signedIn ? "Inbox" : "Staff"}
          </Link>
        ) : null}
      </nav>
    </header>
  );
}
