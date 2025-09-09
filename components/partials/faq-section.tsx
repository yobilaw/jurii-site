
import { FC, ReactNode } from "react";

export interface FaqListItem {
  question: string
  answer: string
}

interface SectionProps {
  sectionTitle: string;
  title: string;
  children: ReactNode;
  list?: FaqListItem[]
}


export const FaqSectionPartial: FC<SectionProps> = (props) => {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl text-center pb-8">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-zinc-800/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-zinc-800/50">
              <span className="inline-flex text-primary">
                {props.sectionTitle}
              </span>
            </div>
            <h2 className="text-3xl font-semibold text-foreground md:text-4xl">
              {props.title}
            </h2>
          </div>
          <div className="mx-auto max-w-4xl pb-12 text-center md:pb-20">
            <div>
              {props.children}
            </div>
          </div>
          {/* Faqs */}
          <ul className="grid gap-8 md:grid-cols-2 lg:gap-y-12 xl:gap-x-16">
            {props.list?.map((item, index) => (
              <li>
                <h4 className="mb-2 text-lg font-semibold">
                  {item.question}
                </h4>
                <p className="text-[1rem] text-muted-foreground">
                  {item.answer}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
