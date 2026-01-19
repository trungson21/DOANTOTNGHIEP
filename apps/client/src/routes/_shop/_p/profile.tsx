import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Settings } from "lucide-react";
import { meQueryOptions } from "@/lib/tanstack/options/auth";
import { QueryBoundary } from "@/components/boundary";
import { ProfileForm } from "@/components/form/block/profile-form";

export const Route = createFileRoute("/_shop/_p/profile")({
  component: () => (
    <div className="bg-card rounded-[2rem] border p-8 shadow-sm md:p-12">
      <div className="mb-10 text-center">
        <div className="bg-primary/5 mx-auto mb-4 flex size-16 items-center justify-center rounded-full">
          <Settings className="text-primary animate-spin-slow size-6" />
        </div>
        <h4 className="font-serif text-3xl font-light">Chi tiết cá nhân</h4>
      </div>

      <ProfileDataWrapper />
    </div>
  )
});

function ProfileDataWrapper() {
  const { data: user, status, error, refetch } = useQuery(meQueryOptions);
  return (
    <QueryBoundary data={user} status={status} error={error} onRetry={() => refetch()}>
      {(me) => <ProfileForm user={me} />}
    </QueryBoundary>
  );
}
