'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { LogIn, Loader2, Bot } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { loginSchema, type LoginFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);
        try {
            await login(data.email, data.password);
            toast.success('Welcome back!');
            router.push('/dashboard');
        } catch (error: any) {
            console.error('Login error:', error);
            toast.error(error.message || 'Failed to sign in. Please check your system credentials.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full min-h-screen bg-[#dae3e6] flex flex-col items-center justify-center p-4 selection:bg-slate-800 selection:text-white">
            
            {/* Top Brand Logo Asset */}
            <div className="flex items-center space-x-2 mb-6 cursor-pointer" onClick={() => router.push('/')}>
                <div className="p-1.5 bg-slate-900 rounded-lg text-white">
                    <Bot className="h-5 w-5" />
                </div>
                <span className="text-lg font-black tracking-tight text-slate-900">OPERANT<span className="text-slate-500 font-medium">.ai</span></span>
            </div>

            <Card className="w-full max-w-md bg-white border border-slate-200/80 shadow-md rounded-2xl p-4 md:p-6">
                <CardHeader className="space-y-1 text-center pt-2 pb-6">
                    <CardTitle className="text-2xl font-black text-slate-900 tracking-tight">
                        Welcome Back
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400">
                        Sign in to connect to your autonomous dashboard workspace
                    </CardDescription>
                </CardHeader>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <CardContent className="space-y-4 p-0 pb-6">
                        <div className="space-y-1.5">
                            <Label htmlFor="email" className="text-xs font-bold text-slate-700">Console Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@business.com"
                                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300 text-xs h-10"
                                {...register('email')}
                            />
                            {errors.email && (
                                <p className="text-[11px] text-red-500 font-medium">{errors.email.message}</p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="password" className="text-xs font-bold text-slate-700">Access Key Password</Label>
                                <span className="text-[11px] font-medium text-slate-400 hover:text-slate-900 transition-colors cursor-pointer">Forgot key?</span>
                            </div>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300 text-xs h-10"
                                {...register('password')}
                            />
                            {errors.password && (
                                <p className="text-[11px] text-red-500 font-medium">{errors.password.message}</p>
                            )}
                        </div>
                    </CardContent>

                    <CardFooter className="flex flex-col space-y-4 p-0 pt-4 border-t border-slate-100">
                        <Button
                            type="submit"
                            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-5 transition-all duration-200"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                                    Synchronizing Node...
                                </>
                            ) : (
                                'Sign In to Console'
                            )}
                        </Button>

                        <div className="text-center text-xs text-slate-400">
                            New to the workspace track?{' '}
                            <Link
                                href="/signup"
                                className="text-slate-900 hover:underline font-bold transition-colors"
                            >
                                Register your business
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </div>
    );
}