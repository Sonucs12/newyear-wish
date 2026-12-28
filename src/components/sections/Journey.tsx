import { FriendshipPath } from "@/components/graphics/FriendshipPath";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { wish } from "@/config/wish";

export function Journey() {
  return (
    <section className="px-6 py-16">
      <SectionHeading kicker="2026 with you">{wish.journey.heading}</SectionHeading>
      <div className="mt-12">
        <FriendshipPath milestones={wish.journey.milestones} />
      </div>
    </section>
  );
}
