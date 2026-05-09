import React from 'react';

export function Toast({ toast }) {
    if (!toast) return null;

    const bgClass = toast.type === 'error' ? 'bg-red-500' : 'bg-green-500';

    return (
        <div className={`fixed bottom-4 right-4 text-white px-6 py-3 rounded shadow-lg transition-all ${bgClass} z-50 flex items-center gap-2`}>
            <span className="font-semibold">{toast.type === 'error' ? 'Atenção:' : 'Sucesso:'}</span>
            {toast.message}
        </div>
    );
}

export function Skeleton() {
    return (
        <div className="animate-pulse flex flex-col space-y-4 w-full p-4">
            <div className="h-48 bg-slate-200 rounded-lg w-full"></div>
            <div className="flex-1 space-y-4 py-1">
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="space-y-2">
                    <div className="h-4 bg-slate-200 rounded"></div>
                    <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                    <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
            </div>
        </div>
    );
}
