'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { UserPlus, Loader2, Building2, MapPin, Package, ArrowRight, ArrowLeft, Check, Bot } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import {
    accountDetailsSchema,
    businessDetailsSchema,
    type AccountDetailsFormData,
    type BusinessDetailsFormData,
} from '@/lib/schemas';
import { createBusinessProfile } from '@/lib/firestore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import type { BusinessCategory } from '@/lib/types';

const BUSINESS_CATEGORIES: { value: BusinessCategory; label: string }[] = [
    { value: 'retail', label: 'Retail' },
    { value: 'restaurant', label: 'Restaurant/Food Service' },
    { value: 'e-commerce', label: 'E-Commerce' },
    { value: 'services', label: 'Professional Services' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'technology', label: 'Technology' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'real_estate', label: 'Real Estate' },
    { value: 'other', label: 'Other' },
];

type Step = 1 | 2 | 3;

interface BestSellerItem {
    productName: string;
    description: string;
    averagePrice: string | number;
}

export default function SignupPage() {
    const router = useRouter();
    const { signup, refreshBusinessProfile } = useAuth();
    const [currentStep, setCurrentStep] = useState<Step>(1);
    const [isLoading, setIsLoading] = useState(false);

    const [accountData, setAccountData] = useState<AccountDetailsFormData | null>(null);
    const [businessData, setBusinessData] = useState<BusinessDetailsFormData | null>(null);

    const accountForm = useForm<AccountDetailsFormData>({
        resolver: zodResolver(accountDetailsSchema),
        defaultValues: accountData || {},
    });

    const businessForm = useForm<BusinessDetailsFormData>({
        resolver: zodResolver(businessDetailsSchema),
        defaultValues: businessData || {},
    });

    const [bestSellers, setBestSellers] = useState<BestSellerItem[]>([
        { productName: '', description: '', averagePrice: '' },
    ]);

    const addBestSeller = () => {
        setBestSellers([...bestSellers, { productName: '', description: '', averagePrice: '' }]);
    };

    const removeBestSeller = (index: number) => {
        if (bestSellers.length > 1) {
            setBestSellers(bestSellers.filter((_, i) => i !== index));
        }
    };

    const handleAccountNext = (data: AccountDetailsFormData) => {
        setAccountData(data);
        setCurrentStep(2);
    };

    const handleBusinessNext = (data: BusinessDetailsFormData) => {
        setBusinessData(data);
        setCurrentStep(3);
    };

    const handleFinalSubmit = async () => {
        if (!accountData || !businessData) return;

        let hasValidationError = false;
        const completeBestSellers = bestSellers.map((seller) => {
            const parsedPrice = typeof seller.averagePrice === 'string' 
                ? parseFloat(seller.averagePrice) 
                : seller.averagePrice;

            if (!seller.productName.trim() || isNaN(parsedPrice) || parsedPrice <= 0) {
                hasValidationError = true;
            }

            return {
                productName: seller.productName.trim(),
                description: seller.description.trim(),
                averagePrice: parsedPrice,
            };
        });

        if (hasValidationError) {
            toast.error('Please ensure all added products have a valid name and price greater than 0.');
            return;
        }

        setIsLoading(true);
        try {
            const userCredential = await signup(accountData.email, accountData.password);
            const userId = userCredential.user.uid;

            await createBusinessProfile(userId, {
                ownerName: accountData.ownerName,
                email: accountData.email,
                businessName: businessData.businessName,
                address: {
                    street: businessData.street,
                    city: businessData.city,
                    state: businessData.state,
                    zipCode: businessData.zipCode,
                    country: businessData.country,
                },
                category: businessData.category,
                niche: businessData.niche,
                bestSellers: completeBestSellers,
            });

            await refreshBusinessProfile();
            toast.success('Account created successfully! Welcome aboard! 🎉');
            router.push('/dashboard');
        } catch (error: any) {
            console.error('Signup error:', error);
            toast.error(error.message || 'Failed to create account. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center space-x-4 mb-8">
            {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                    <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                            currentStep === step
                                ? 'bg-slate-900 text-white shadow-sm ring-4 ring-slate-100'
                                : currentStep > step
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-200 text-slate-400'
                        }`}
                    >
                        {currentStep > step ? <Check className="w-4 h-4" /> : step}
                    </div>
                    {step < 3 && (
                        <div
                            className={`w-12 h-[2px] mx-1 transition-all duration-300 ${
                                currentStep > step ? 'bg-emerald-600' : 'bg-slate-200'
                            }`}
                        />
                    )}
                </div>
            ))}
        </div>
    );

    return (
        <div className="w-full min-h-screen bg-[#dae3e6] flex flex-col items-center justify-center p-4 selection:bg-slate-800 selection:text-white">
            
            {/* Top Brand Logo Asset */}
            <div className="flex items-center space-x-2 mb-6 cursor-pointer" onClick={() => router.push('/')}>
                <div className="p-1.5 bg-slate-900 rounded-lg text-white">
                    <Bot className="h-5 w-5" />
                </div>
                <span className="text-lg font-black tracking-tight text-slate-900">OPERANT<span className="text-slate-500 font-medium">.ai</span></span>
            </div>

            <Card className="w-full max-w-xl bg-white border border-slate-200/80 shadow-md rounded-2xl p-4 md:p-6">
                <CardHeader className="space-y-1 text-center pt-2 pb-6">
                    <CardTitle className="text-2xl font-black text-slate-900 tracking-tight">
                        Create Your Business Account
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-400">
                        {currentStep === 1 && "Let's start with your account details"}
                        {currentStep === 2 && 'Tell us about your business metrics'}
                        {currentStep === 3 && 'What are your core best-selling products?'}
                    </CardDescription>
                </CardHeader>

                {renderStepIndicator()}

                {/* Step 1: Account Details Form */}
                {currentStep === 1 && (
                    <form onSubmit={accountForm.handleSubmit(handleAccountNext)}>
                        <CardContent className="space-y-4 p-0">
                            <div className="space-y-1.5">
                                <Label htmlFor="ownerName" className="text-xs font-bold text-slate-700">Your Name</Label>
                                <Input
                                    id="ownerName"
                                    placeholder="John Doe"
                                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300 text-xs h-10"
                                    {...accountForm.register('ownerName')}
                                />
                                {accountForm.formState.errors.ownerName && (
                                    <p className="text-[11px] text-red-500 font-medium">{accountForm.formState.errors.ownerName.message}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="email" className="text-xs font-bold text-slate-700">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="you@business.com"
                                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300 text-xs h-10"
                                    {...accountForm.register('email')}
                                />
                                {accountForm.formState.errors.email && (
                                    <p className="text-[11px] text-red-500 font-medium">{accountForm.formState.errors.email.message}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="password" className="text-xs font-bold text-slate-700">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300 text-xs h-10"
                                    {...accountForm.register('password')}
                                />
                                {accountForm.formState.errors.password && (
                                    <p className="text-[11px] text-red-500 font-medium">{accountForm.formState.errors.password.message}</p>
                                )}
                            </div>

                            <div className="space-y-1.5 pb-4">
                                <Label htmlFor="confirmPassword" className="text-xs font-bold text-slate-700">Confirm Password</Label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="••••••••"
                                    className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus-visible:ring-slate-300 text-xs h-10"
                                    {...accountForm.register('confirmPassword')}
                                />
                                {accountForm.formState.errors.confirmPassword && (
                                    <p className="text-[11px] text-red-500 font-medium">{accountForm.formState.errors.confirmPassword.message}</p>
                                )}
                            </div>
                        </CardContent>

                        <CardFooter className="flex flex-col space-y-4 p-0 pt-4 border-t border-slate-100">
                            <Button
                                type="submit"
                                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-5"
                            >
                                Continue <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>

                            <div className="text-center text-xs text-slate-400">
                                Already have a platform space?{' '}
                                <Link href="/login" className="text-slate-900 hover:underline font-bold">
                                    Sign in
                                </Link>
                            </div>
                        </CardFooter>
                    </form>
                )}

                {/* Step 2: Business Information */}
                {currentStep === 2 && (
                    <form onSubmit={businessForm.handleSubmit(handleBusinessNext)}>
                        <CardContent className="space-y-4 p-0 pb-4">
                            <div className="space-y-1.5">
                                <Label htmlFor="businessName" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                                    <Building2 className="w-3.5 h-3.5 text-slate-400" /> Business Name
                                </Label>
                                <Input
                                    id="businessName"
                                    placeholder="Acme Enterprise"
                                    className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10"
                                    {...businessForm.register('businessName')}
                                />
                                {businessForm.formState.errors.businessName && (
                                    <p className="text-[11px] text-red-500 font-medium">{businessForm.formState.errors.businessName.message}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2 space-y-1.5">
                                    <Label htmlFor="street" className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> Operational Address
                                    </Label>
                                    <Input
                                        id="street"
                                        placeholder="123 Alpha Hub St"
                                        className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10"
                                        {...businessForm.register('street')}
                                    />
                                    {businessForm.formState.errors.street && (
                                        <p className="text-[11px] text-red-500 font-medium">{businessForm.formState.errors.street.message}</p>
                                    )}
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="city" className="text-xs font-bold text-slate-700">City</Label>
                                    <Input id="city" placeholder="Guna" className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10" {...businessForm.register('city')} />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="state" className="text-xs font-bold text-slate-700">State / Region</Label>
                                    <Input id="state" placeholder="MP" className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10" {...businessForm.register('state')} />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="zipCode" className="text-xs font-bold text-slate-700">Postal ZIP Code</Label>
                                    <Input id="zipCode" placeholder="473001" className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10" {...businessForm.register('zipCode')} />
                                </div>

                                <div className="space-y-1.5">
                                    <Label htmlFor="country" className="text-xs font-bold text-slate-700">Country</Label>
                                    <Input id="country" placeholder="India" className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10" {...businessForm.register('country')} />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="category" className="text-xs font-bold text-slate-700">Business Sector</Label>
                                <Select
                                    onValueChange={(value) => businessForm.setValue('category', value as BusinessCategory)}
                                    defaultValue={businessData?.category}
                                >
                                    <SelectTrigger className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10">
                                        <SelectValue placeholder="Select industrial sector" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white border border-slate-200">
                                        {BUSINESS_CATEGORIES.map((cat) => (
                                            <SelectItem key={cat.value} value={cat.value} className="text-slate-800 text-xs">
                                                {cat.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5">
                                <Label htmlFor="niche" className="text-xs font-bold text-slate-700">Operational Niche focus</Label>
                                <Input
                                    id="niche"
                                    placeholder="e.g., Enterprise B2B SaaS distribution"
                                    className="bg-slate-50 border-slate-200 text-slate-900 text-xs h-10"
                                    {...businessForm.register('niche')}
                                />
                            </div>
                        </CardContent>

                        <CardFooter className="flex gap-3 p-0 pt-4 border-t border-slate-100">
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1 border-slate-200 text-slate-600 hover:bg-slate-50 text-xs py-5"
                                onClick={() => setCurrentStep(1)}
                            >
                                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-5"
                            >
                                Continue <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                            </Button>
                        </CardFooter>
                    </form>
                )}

                {/* Step 3: Best Selling Nodes Selection */}
                {currentStep === 3 && (
                    <>
                        <CardContent className="space-y-4 p-0 pb-4">
                            <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-2">
                                <Package className="w-4 h-4 text-slate-500" />
                                <span>Best Selling Catalog Nodes</span>
                            </div>

                            {bestSellers.map((seller, index) => (
                                <div key={index} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 relative group">
                                    <div className="flex items-center justify-between">
                                        <Label className="text-xs font-bold text-slate-500">Product Line #{index + 1}</Label>
                                        {bestSellers.length > 1 && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                className="text-red-600 hover:bg-red-50 text-[11px] h-7 px-2"
                                                onClick={() => removeBestSeller(index)}
                                            >
                                                Remove
                                            </Button>
                                        )}
                                    </div>

                                    <Input
                                        placeholder="Product / Service asset name"
                                        value={seller.productName}
                                        onChange={(e) => {
                                            const updated = [...bestSellers];
                                            updated[index].productName = e.target.value;
                                            setBestSellers(updated);
                                        }}
                                        className="bg-white border-slate-200 text-slate-900 text-xs h-9"
                                    />

                                    <Input
                                        placeholder="Short metadata description (optional)"
                                        value={seller.description}
                                        onChange={(e) => {
                                            const updated = [...bestSellers];
                                            updated[index].description = e.target.value;
                                            setBestSellers(updated);
                                        }}
                                        className="bg-white border-slate-200 text-slate-900 text-xs h-9"
                                    />

                                    <Input
                                        type="text"
                                        inputMode="decimal"
                                        placeholder="Average deployment cost ($)"
                                        value={seller.averagePrice}
                                        onChange={(e) => {
                                            const updated = [...bestSellers];
                                            updated[index].averagePrice = e.target.value;
                                            setBestSellers(updated);
                                        }}
                                        className="bg-white border-slate-200 text-slate-900 text-xs h-9"
                                    />
                                </div>
                            ))}

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full border-dashed border-slate-300 text-slate-600 hover:bg-slate-50 text-xs"
                                onClick={addBestSeller}
                            >
                                + Add Another Product Track
                            </Button>
                        </CardContent>

                        <CardFooter className="flex gap-3 p-0 pt-4 border-t border-slate-100">
                            <Button
                                type="button"
                                variant="outline"
                                className="flex-1 border-slate-200 text-slate-600 text-xs py-5"
                                onClick={() => setCurrentStep(2)}
                                disabled={isLoading}
                            >
                                <ArrowLeft className="mr-1.5 h-3.5 w-3.5" /> Back
                            </Button>
                            <Button
                                type="button"
                                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-5"
                                onClick={handleFinalSubmit}
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                                        Deploying Cluster Node...
                                    </>
                                ) : (
                                    <>
                                        <Check className="mr-1.5 h-3.5 w-3.5" />
                                        Initialize Account
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </>
                )}
            </Card>
        </div>
    );
}