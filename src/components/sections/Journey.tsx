import { FriendshipPath } from "@/components/graphics/FriendshipPath";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { memories } from "@/content/memories";
import { wish } from "@/content/wish";

export function Journey() {
  return (
    <section className="px-6 py-16">
      <SectionHeading kicker={wish.journey.kicker}>{wish.journey.heading}</SectionHeading>
      <div className="mt-12">
        <FriendshipPath milestones={memories} />
      </div>
    </section>
  );
}
