import { Link } from '@inertiajs/react';
import {
    CircleCheck,
    History,
    Lock,
    RefreshCw,
    ShieldCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { BrandMark, ReceiptCheckIcon } from '@/components/brand-mark';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const brandPoints: { icon: LucideIcon; text: string }[] = [
    {
        icon: CircleCheck,
        text: 'Automatic analysis for every expense, with rejection reasons.',
    },
    {
        icon: RefreshCw,
        text: 'Real-time tracking of asynchronous processing.',
    },
    {
        icon: History,
        text: 'Attempt history and results always available.',
    },
];

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="min-h-svh bg-background lg:grid lg:grid-cols-[46%_54%]">
            <aside className="relative hidden overflow-hidden auth-brand-panel px-[46px] pt-[38px] pb-[34px] text-sidebar-foreground lg:flex lg:flex-col">
                <ReceiptCheckIcon
                    strokeWidth={0.7}
                    className="pointer-events-none absolute -right-16 -bottom-[70px] size-[360px] rotate-[-7deg] text-sidebar-primary opacity-[0.16]"
                />

                <Link
                    href={home()}
                    className="relative z-10 inline-flex w-fit items-center gap-2.5 rounded-md text-sidebar-foreground focus-visible:ring-[3px] focus-visible:ring-sidebar-ring focus-visible:outline-none"
                >
                    <BrandMark size="md" tone="mint" />
                    <span className="text-[20px] leading-none font-semibold tracking-[-0.025em] text-sidebar-foreground">
                        Reembolsos
                    </span>
                </Link>

                <div className="relative z-10 my-auto max-w-[430px] py-[30px]">
                    <div className="text-[11px] leading-[1.4] font-semibold tracking-[0.13em] text-sidebar-primary uppercase">
                        Corporate reimbursements
                    </div>
                    <p className="mt-3 text-[38px] leading-[1.1] font-semibold tracking-[-0.032em] text-sidebar-foreground">
                        Organized expenses.
                        <br />
                        Clear decisions.
                    </p>
                    <p className="mt-3.5 max-w-[390px] text-[14.5px] leading-[1.6] text-sidebar-foreground/80">
                        Register, track and understand every reimbursement in
                        one place — from draft to analysis result, without
                        reloading the page.
                    </p>

                    <ul className="mt-7 flex flex-col gap-3">
                        {brandPoints.map((point) => (
                            <li
                                key={point.text}
                                className="flex items-start gap-2.5 text-[13px] leading-[1.45] text-sidebar-foreground/90"
                            >
                                <span
                                    className="mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-[8px] bg-sidebar-primary/15 text-sidebar-primary"
                                    aria-hidden="true"
                                >
                                    <point.icon
                                        className="size-3.5"
                                        strokeWidth={2.2}
                                    />
                                </span>
                                <span>{point.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 text-[11.5px] text-sidebar-muted">
                    <span>© 2026 Reembolsos</span>
                    <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck
                            className="size-[13px]"
                            aria-hidden="true"
                        />
                        Protected environment
                    </span>
                </div>
            </aside>

            <div className="flex min-h-svh flex-col bg-background">
                <div className="relative overflow-hidden auth-brand-panel px-5 pt-5 pb-7 text-sidebar-foreground lg:hidden">
                    <ReceiptCheckIcon
                        strokeWidth={0.7}
                        className="pointer-events-none absolute -right-[70px] -bottom-[70px] size-[200px] rotate-[-7deg] text-sidebar-primary opacity-[0.16]"
                    />
                    <Link
                        href={home()}
                        className="relative z-10 inline-flex w-fit items-center gap-2.5 rounded-md text-sidebar-foreground focus-visible:ring-[3px] focus-visible:ring-sidebar-ring focus-visible:outline-none"
                    >
                        <BrandMark size="md" tone="mint" />
                        <span className="text-[17px] leading-none font-semibold tracking-[-0.025em] text-sidebar-foreground">
                            Reembolsos
                        </span>
                    </Link>
                    <p className="relative z-10 mt-4 max-w-[290px] text-[12.5px] leading-[1.5] text-sidebar-foreground/80">
                        Organized expenses. Clear decisions.
                    </p>
                </div>

                <main className="flex flex-1 items-center justify-center px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
                    <div className="w-full max-w-[400px]">
                        <div className="rounded-[18px] border border-border bg-card p-6 text-card-foreground shadow-card sm:p-7">
                            <div className="text-[11px] leading-[1.4] font-semibold tracking-[0.10em] text-primary uppercase">
                                Reembolsos
                            </div>

                            {title && (
                                <h1 className="mt-1.5 text-[21px] leading-[1.15] font-semibold tracking-[-0.026em] text-foreground sm:text-[25px]">
                                    {title}
                                </h1>
                            )}

                            {description && (
                                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-muted-foreground">
                                    {description}
                                </p>
                            )}

                            <div className="mt-5">{children}</div>
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-1.5 text-[11.5px] text-muted-foreground">
                            <Lock className="size-[13px]" aria-hidden="true" />
                            <span>
                                Restricted access for authenticated users
                            </span>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
