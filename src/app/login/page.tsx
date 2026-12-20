"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Eye,
  EyeOff,
  Flame,
  GraduationCap,
  Loader2,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/auth-context";
import { DEMO_ACCOUNTS, ROLE_DEFAULT_ROUTES } from "@/lib/constants";
import { loginSchema, type LoginFormValues } from "@/lib/validations";
import type { UserRole } from "@/types";

const ROLE_ICONS: Record<UserRole, React.ElementType> = {
  admin: ShieldCheck,
  teacher: UserCheck,
  student: GraduationCap,
  parent: Users,
};

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [forgotOpen, setForgotOpen] = React.useState(false);
  const [forgotEmail, setForgotEmail] = React.useState("");

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      identifier: "admin@demo.com",
      password: "admin123",
      rememberMe: true,
    },
  });

  React.useEffect(() => {
    if (!loading && user) {
      router.replace(ROLE_DEFAULT_ROUTES[user.role]);
    }
  }, [user, loading, router]);

  const onSubmit = async (values: LoginFormValues) => {
    setSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 380));
      const loggedIn = login(values.identifier, values.password);
      toast.success(`Welcome back, ${loggedIn.name}!`);
      router.push(ROLE_DEFAULT_ROUTES[loggedIn.role]);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to sign in.");
      setSubmitting(false);
    }
  };

  const fillDemo = (email: string, password: string) => {
    form.setValue("identifier", email, { shouldValidate: true });
    form.setValue("password", password, { shouldValidate: true });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-background">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-sidebar p-10 text-sidebar-foreground">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
            <Flame className="h-5 w-5" />
          </div>
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">
              Ember Academy
            </p>
            <p className="text-[11px] uppercase tracking-wider text-sidebar-muted">
              Institute Operating System
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-sidebar-border bg-sidebar-hover px-3 py-1 text-xs font-medium text-accent-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Academic Session 2026–27
          </div>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white">
            Calm, unified operations for modern coaching institutes.
          </h1>
          <p className="text-sm leading-relaxed text-sidebar-muted max-w-md">
            Manage admissions, batches, daily attendance, fee installments, test
            analytics, study materials, and parent updates from one warm, focused
            workspace.
          </p>

          <div className="grid grid-cols-3 gap-4 border-t border-sidebar-border pt-6">
            <div>
              <p className="text-2xl font-semibold text-white">4 Roles</p>
              <p className="mt-0.5 text-xs text-sidebar-muted">Dedicated portals</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-white">91.4%</p>
              <p className="mt-0.5 text-xs text-sidebar-muted">Avg. attendance</p>
            </div>
            <div>
              <p className="text-2xl font-semibold text-primary">Live</p>
              <p className="mt-0.5 text-xs text-sidebar-muted">Local demo state</p>
            </div>
          </div>
        </div>

        <p className="text-xs text-sidebar-muted">
          © 2026 Ember Academy · Kothrud, Pune · Frontend Demo Environment
        </p>
      </div>

      {/* Right Login Form Panel */}
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10 lg:col-span-7">
        <div className="mx-auto w-full max-w-md">
          {/* Mobile Brand Header */}
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-white">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                Ember Academy
              </p>
              <p className="text-[11px] text-muted-foreground">
                Coaching Management System
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 sm:p-8 shadow-card">
            <div className="mb-6">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Sign in to your account
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Enter your email or mobile number to access your portal.
              </p>
            </div>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="identifier">Email or Mobile Number</Label>
                <Input
                  id="identifier"
                  placeholder="admin@demo.com or +91 98201 44510"
                  autoComplete="username"
                  {...form.register("identifier")}
                />
                {form.formState.errors.identifier && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.identifier.message}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button
                    type="button"
                    onClick={() => setForgotOpen(true)}
                    className="text-xs font-medium text-primary hover:text-primary-hover"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    autoComplete="current-password"
                    className="pr-10"
                    {...form.register("password")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {form.formState.errors.password && (
                  <p className="text-xs text-destructive">
                    {form.formState.errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Checkbox
                  id="rememberMe"
                  checked={form.watch("rememberMe")}
                  onCheckedChange={(checked) =>
                    form.setValue("rememberMe", Boolean(checked))
                  }
                />
                <Label
                  htmlFor="rememberMe"
                  className="font-normal text-muted-foreground cursor-pointer"
                >
                  Keep me signed in on this device
                </Label>
              </div>

              <Button type="submit" className="w-full h-10" disabled={submitting}>
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? "Signing in…" : "Sign In"}
              </Button>
            </form>
          </div>

          {/* Demo Accounts Quick Selector */}
          <div className="mt-6">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Demo Accounts (Click to Autofill)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DEMO_ACCOUNTS.map((acc) => {
                const Icon = ROLE_ICONS[acc.role];
                const isSelected =
                  form.watch("identifier").toLowerCase() === acc.email;
                return (
                  <button
                    key={acc.role}
                    type="button"
                    onClick={() => fillDemo(acc.email, acc.password)}
                    className={`flex items-start gap-2.5 rounded-lg border p-3 text-left transition-colors ${
                      isSelected
                        ? "border-primary bg-accent-soft"
                        : "border-border bg-card hover:border-accent-border hover:bg-accent-soft/40"
                    }`}
                  >
                    <div
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${
                        isSelected
                          ? "bg-primary text-white"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold capitalize text-foreground">
                        {acc.role}
                      </p>
                      <p className="truncate text-[11px] text-muted-foreground">
                        {acc.email}
                      </p>
                      <p className="text-[10px] font-mono text-accent-foreground">
                        {acc.password}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Dialog */}
      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Reset password</DialogTitle>
            <DialogDescription>
              In this frontend demo, please use any of the demo account
              passwords shown on the login screen.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <Label htmlFor="forgot-email">Registered email</Label>
            <Input
              id="forgot-email"
              placeholder="name@emberacademy.in"
              value={forgotEmail}
              onChange={(e) => setForgotEmail(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setForgotOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                toast.success(
                  `Password reset instructions sent to ${forgotEmail || "your email"} (demo).`
                );
                setForgotOpen(false);
                setForgotEmail("");
              }}
            >
              Send Reset Link
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
