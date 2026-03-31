"use client";
import Navbar from "./Navbar";
import React from "react";
import { useState, useEffect } from "react";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export default function HomePage({ children }: { children: React.ReactNode }) {
    const [whatsappNumber, setWhatsappNumber] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStoreInfo = async () => {
            try {
                const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://localhost:7067';
                const response = await fetch(`${API_URL}/api/v1/store-info`);
                const data = await response.json();

                if (data.success && data.data?.whatsapp) {
                    let number = data.data.whatsapp.replace(/[^0-9]/g, '');
                    setWhatsappNumber(number);
                    console.log('✅ WhatsApp number loaded:', number);
                } else {
                    console.log('❌ No WhatsApp number found in API');
                }
            } catch (error) {
                console.error('Failed to fetch:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStoreInfo();
    }, []);
    return (
        <>
            <Navbar phoneNumber={whatsappNumber ?? ""} />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppButton phoneNumber={whatsappNumber ?? ""} loading={loading}/>
        </>
    );
}