import classNames from "classnames";
import Link from "next/link";

export default function PoweredBy({ className }: { className?: string }) {
    return (
        <div className="flex items-center justify-center py-2">
            <Link
                target="_blank"
                href="https://linktr.ee/alphaisx"
                className="inline-flex items-center gap-2"
            >
                <span className={classNames("text-xs font-semibold text-gray-200", className)}>Powered By</span>
                <div
                    className="bg-no-repeat bg-contain bg-center w-20 h-8 rounded-xl"
                    style={{
                        backgroundImage:
                            "url('/img/alpha.svg')",
                    }}
                ></div>
            </Link>
        </div>
    )
}
