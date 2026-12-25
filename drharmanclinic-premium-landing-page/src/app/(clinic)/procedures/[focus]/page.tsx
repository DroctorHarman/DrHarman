import { ProcedureRegistry } from "@/components/dashboard/procedures/ProcedureRegistry";
import { ButtonLink } from "@/components/dashboard/ui/Button";
import { Card } from "@/components/dashboard/ui/Card";
import { EmptyState } from "@/components/dashboard/ui/EmptyState";
import { PageHeader } from "@/components/dashboard/ui/PageHeader";
import { PROCEDURE_FOCUS_META, type ProcedureFocus } from "@/lib/dashboard/types";

const FOCUS_KEYS = Object.keys(PROCEDURE_FOCUS_META) as ProcedureFocus[];

export default async function ProcedureFocusPage({
  params,
}: {
  params: Promise<{ focus: string }>;
}) {
  const { focus } = await params;

  if (!FOCUS_KEYS.includes(focus as ProcedureFocus)) {
    return (
      <div className="space-y-5 dash-fade-in">
        <PageHeader
          eyebrow="Case registry"
          title="Procedure view not found"
          description="That registry focus does not exist. Choose laparoscopic, endoscopy, bariatric, thyroid, breast or colorectal from the sidebar."
          actions={
            <ButtonLink href="/procedures" variant="secondary">
              All cases
            </ButtonLink>
          }
        />
        <Card className="p-5">
          <EmptyState
            variant="filtered"
            title="Unknown procedure focus"
            description="The link may be out of date. Open the full registry or pick a view from the sidebar."
            action={
              <ButtonLink href="/procedures" size="sm">
                View all cases
              </ButtonLink>
            }
          />
        </Card>
      </div>
    );
  }

  return <ProcedureRegistry focus={focus as ProcedureFocus} />;
}
