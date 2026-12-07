import SiteShell from "@/components/site/SiteShell";
import ApplyForm from "@/components/site/ApplyForm";

export default function ApplyPage() {
  return (
    <SiteShell current="apply" join={false}>
      <ApplyForm />
    </SiteShell>
  );
}
