import React from 'react'
import type{ GlassCardProps } from '../types.ts/User'

export const GlassCard = ({title, children}: GlassCardProps) => {
    return (
        <div
        className="p-8 m-4 rounded-2xl bg-white/30 backdrop-blur-md border border-white/20 shadow-xl"
        >
            <h3 className="text-lg font-semibold text-gray-700 mb-4 border-b pb-2">{title}</h3>
            <div className="content text-gray-600">
                {children}
            </div>
        </div>

    )
}
