import { CmsForm } from "@/components/forms/cms-form"
import { Hub } from "@/components/site/hub"
import { ButtonLink, Container, Heading } from "@/components/site/ui"
import type { ContactCtaBlock as ContactCta } from "@/lib/cms/blocks"
import { getForm } from "@/lib/cms/content"
import { Section } from "./section"

/** The anchor each form is linked to from elsewhere on the site. */
const anchors: Record<string, string> = {
  "founding-application": "apply",
  "demo-request": "demo-form",
  contact: "contact-form",
  "student-list": "students-form",
}

export async function ContactCtaBlock({ block }: { block: ContactCta }) {
  const form = block.form_key ? await getForm(block.form_key) : null

  if (form) {
    return (
      <Section id={anchors[form.key] ?? form.key}>
        <div className="flex flex-wrap items-start gap-12">
          <div className="flex flex-[1_1_280px] flex-col gap-5">
            <Heading>{block.heading}</Heading>
            {block.text && (
              <p className="text-[17px] leading-relaxed text-muted-foreground">{block.text}</p>
            )}
          </div>
          <div className="flex flex-[1.5_1_320px] flex-col gap-7 rounded-[28px] border bg-white p-6 md:p-12">
            {form.description && form.description !== block.text && (
              <p className="text-muted-foreground">{form.description}</p>
            )}
            <CmsForm form={form} />
          </div>
        </div>
      </Section>
    )
  }

  return (
    <section className="py-14 md:py-20">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink p-8 md:p-10">
          <div className="flex items-center gap-5">
            <Hub />
            <div>
              <h2 className="text-2xl font-bold text-white">{block.heading}</h2>
              {block.text && <p className="text-mist">{block.text}</p>}
            </div>
          </div>
          <ButtonLink href={block.primary_cta.href} variant="inverse">
            {block.primary_cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
