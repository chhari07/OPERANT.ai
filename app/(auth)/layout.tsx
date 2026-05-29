import type React from "react"

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-background text-foreground transition-colors duration-200">
            
            {/* Background Grid Mesh / Ambient Accent Overlay */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[radial-gradient(var(--foreground)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
            
            {/* Soft Central Radial Bloom Effect */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_40%,var(--background)_100%)] opacity-60 pointer-events-none" />

            {/* Layout Presentation Wrapper Frame */}
            <div className="relative z-10 w-full flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-6xl">
                    {children}
                </div>
            </div>

            {/* Decorative Vector Ambient Elements (Adjusted to blend safely with Light & Dark variable states) */}
            <div className="absolute -top-12 -right-12 w-96 h-96 bg-accent/10 dark:bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-[450px] h-[450px] bg-muted/50 dark:bg-muted/10 rounded-full blur-[120px] pointer-events-none" />
        </div>
    )
}