import Link from "next/link";

type RefProps = {
  linkRef: string;
  refTitle: string;
};

export function Ref({ linkRef, refTitle }: RefProps) {
  return (
    <li>
      <Link className="hover:text-[var(--brand)]" href={`/${linkRef}`}>
        {refTitle}
      </Link>
    </li>
  );
}
