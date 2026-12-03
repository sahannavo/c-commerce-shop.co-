import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TextReveal } from "@/components/ui/TextReveal";
import { ProfileView } from "@/features/profile/components/ProfileView";

export default function ProfilePage() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-8">
      <div className="border-t border-black/10" />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Profile" }]}
      />

      <TextReveal
        as="h1"
        text="MY ACCOUNT"
        staggerMs={70}
        className="font-display text-3xl sm:text-[40px] text-black uppercase mb-6 sm:mb-8"
      />

      <ProfileView />
    </div>
  );
}
