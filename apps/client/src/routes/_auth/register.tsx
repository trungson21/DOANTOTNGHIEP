"use client";

import * as React from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react"; // Hoặc motion/react
import { ChevronLeft } from "lucide-react";

import { RegisterForm } from "@/components/form/block/regiter-form";

export const Route = createFileRoute("/_auth/register")({
  component: RouteComponent
});

function RouteComponent() {
  return <RegisterForm className="w-full max-w-xl" />;
}
