"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSpreadsheet,
  Flame,
  GraduationCap,
  IndianRupee,
  Layers,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Settings,
  TrendingUp,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NotificationDropdown } from "./notification-dropdown";
import { SidebarThemeControls } from "@/components/theme/SidebarThemeControls";
import { useAuth } from "@/contexts/auth-context";
import { useAppData } from "@/contexts/app-data-context";
import {
  APP_NAME,
  ROLE_DEFAULT_ROUTES,
  ROLE_LABELS,
  ROLE_NAV_ITEMS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

const ICON_MAP: Record<string, React.ElementType> = {
  LayoutDashboard,
  UserPlus,
  GraduationCap,
  Users,
  Layers,
  CalendarDays,
  ClipboardCheck,
  IndianRupee,
  FileSpreadsheet,
  Megaphone,
  Bell,
  Settings,
  BookOpen,
  TrendingUp,
};

interface DashboardLayoutProps {
  allowedRole: UserRole;
  children: React.ReactNode;
}

export function DashboardLayout({ allowedRole, children }: DashboardLayoutProps) {
  const { user, loading, logout } = useAuth();
  const { db } = useAppData();
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Role-based route guard
  React.useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user.role !== allowedRole) {
      router.replace(ROLE_DEFAULT_ROUTES[user.role]);
    }
  }, [user, loading, allowedRole, router]);

  // Close mobile drawer on route change
  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (loading || !user || user.role !== allowedRole) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
            <Flame className="h-5 w-5" />
          </div>
          <p className="text-xs font-medium text-muted-foreground">
            Loading workspace…
          </p>
        </div>
      </div>
    );
  }

  const navItems = ROLE_NAV_ITEMS[user.role];

  // Build readable breadcrumbs from pathname
  const segments = pathname
    .split("/")
    .filter(Boolean)
    .map((seg, idx, arr) => {
      const href = "/" + arr.slice(0, idx + 1).join("/");
      const label = seg
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
      return { href, label };
    });

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Brand header */}
      <div
        className={cn(
          "flex h-16 items-center border-b border-sidebar-border px-4",
          collapsed && !isMobile ? "justify-center px-2" : "justify-between"
        )}
      >
        <Link
          href={ROLE_DEFAULT_ROUTES[user.role]}
          className="flex items-center gap-2.5 min-w-0"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-white">
            <Flame className="h-4 w-4" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-white">
                {db.settings.name || APP_NAME}
              </p>
              <p className="truncate text-[10px] font-medium uppercase tracking-wider text-sidebar-muted">
                {ROLE_LABELS[user.role]} Portal
              </p>
            </div>
          )}
        </Link>
        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-md p-1 text-sidebar-muted hover:bg-sidebar-hover hover:text-white"
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Navigation links */}
      <nav className="sidebar-scroll flex-1 overflow-y-auto px-2.5 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = ICON_MAP[item.icon] ?? LayoutDashboard;
          const active =
            pathname === item.href ||
            (item.href !== `/${user.role}/dashboard` &&
              pathname.startsWith(item.href + "/"));

          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed && !isMobile ? item.label : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all",
                collapsed && !isMobile && "justify-center px-2",
                active
                  ? "bg-primary/15 text-primary shadow-sm"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-foreground"
              )}
            >
              {active && (!collapsed || isMobile) && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-primary"
                />
              )}
              <Icon className={cn("h-[17px] w-[17px] shrink-0", active && "text-primary")} />
              {(!collapsed || isMobile) && (
                <span className="truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom user info & collapse button */}
      <div className="border-t border-sidebar-border p-3">
        <SidebarThemeControls collapsed={collapsed} isMobile={isMobile} />
        {(!collapsed || isMobile) && (
          <div className="mb-2 rounded-md bg-sidebar-hover/80 px-3 py-2.5">
            <p className="truncate text-xs font-semibold text-sidebar-foreground">
              {user.name}
            </p>
            <p className="truncate text-[11px] text-sidebar-muted">{user.email}</p>
          </div>
        )}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={logout}
            className={cn(
              "flex flex-1 items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-sidebar-foreground/80 transition-colors hover:bg-sidebar-hover hover:text-white",
              collapsed && !isMobile && "justify-center px-2"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {(!collapsed || isMobile) && <span>Sign Out</span>}
          </button>
          {!isMobile && (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              className="hidden lg:flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-sidebar-muted transition-colors hover:bg-sidebar-hover hover:text-white"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "no-print hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block transition-[width] duration-200 border-r border-sidebar-border",
          collapsed ? "lg:w-[70px]" : "lg:w-[244px]"
        )}
      >
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-[260px] shadow-dropdown">
            {renderSidebarContent(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div
        className={cn(
          "flex flex-1 flex-col min-w-0 transition-[padding] duration-200",
          collapsed ? "lg:pl-[70px]" : "lg:pl-[244px]"
        )}
      >
        {/* Top Navbar */}
        <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/95 backdrop-blur-sm px-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground lg:hidden hover:bg-muted"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <nav
              aria-label="Breadcrumb"
              className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground min-w-0"
            >
              {segments.map((seg, idx) => (
                <React.Fragment key={seg.href}>
                  {idx > 0 && <span className="text-muted-foreground/60">/</span>}
                  {idx === segments.length - 1 ? (
                    <span className="font-semibold text-foreground truncate">
                      {seg.label}
                    </span>
                  ) : (
                    <Link
                      href={idx === 0 ? ROLE_DEFAULT_ROUTES[user.role] : seg.href}
                      className="hover:text-primary transition-colors truncate"
                    >
                      {seg.label}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>

            <span className="sm:hidden text-sm font-semibold text-foreground truncate">
              {segments[segments.length - 1]?.label ?? "Dashboard"}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <NotificationDropdown />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-md border border-border bg-card pl-1.5 pr-3 py-1 text-left transition-colors hover:bg-muted"
                >
                  <Avatar className="h-7 w-7">
                    <AvatarFallback className="text-[11px]">
                      {user.avatarInitials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden md:block leading-tight">
                    <p className="text-xs font-semibold text-foreground">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {ROLE_LABELS[user.role]}
                    </p>
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="font-normal">
                  <p className="text-xs font-semibold text-foreground">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user.role === "admin" && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin/settings">
                      <Settings className="h-4 w-4 text-muted-foreground" />
                      Institute Settings
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href={ROLE_DEFAULT_ROUTES[user.role]}>
                    <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
                    Go to Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:text-destructive focus:bg-destructive-soft"
                >
                  <LogOut className="h-4 w-4" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
