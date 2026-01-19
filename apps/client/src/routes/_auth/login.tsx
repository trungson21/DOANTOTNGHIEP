"use client";

import { LoginForm } from "@/components/form/block/login-form";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react"; // Hoặc motion/react tùy setup của bạn
import { ChevronLeft } from "lucide-react";

export const Route = createFileRoute("/_auth/login")({
  component: RouteComponent
});

function RouteComponent() {
  return <LoginForm className="w-full max-w-md" />;
}
