import React from 'react';
import { usePropertyFlow } from '../hooks/usePropertyFlow';
import { Toast } from '../components/UXComponents';
import { Step1Input, Step2Preview, Step3Brand, Step4Result } from '../components/Steps';

export function Home() {
    const flow = usePropertyFlow();

    const renderStep = () => {
        switch (flow.step) {
            case 1:
                return <Step1Input {...flow} />;
            case 2:
                return <Step2Preview {...flow} />;
            case 3:
                return <Step3Brand {...flow} />;
            case 4:
                return <Step4Result {...flow} />;
            default:
                return <Step1Input {...flow} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200 text-gray-800">
            <nav className="border-b bg-white/70 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter cursor-pointer" onClick={flow.resetFlow}>
                        <span className="text-blue-600">Imóvel</span>
                        <span className="text-gray-900">Post</span>
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded ml-2 uppercase tracking-widest font-bold">AI MVP</span>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-6 py-8">
                {renderStep()}
            </main>

            <Toast toast={flow.toastMessage} />
        </div>
    );
}
