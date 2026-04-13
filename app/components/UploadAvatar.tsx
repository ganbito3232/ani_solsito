"use client";

import { useState } from "react";
import { toBase64 } from "../utils/toBase64";

export default function UploadAvatar() {
    const [preview, setPreview] = useState<string | null>(null);
    const [emoji, setEmoji] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleUpload = async (file: File) => {
        setLoading(true);
        setEmoji(null);

        const base64 = await toBase64(file);
        setPreview(base64);

        try {
            const res = await fetch("/api/avatar", {
                method: "POST",
                body: JSON.stringify({ image: base64 }),
            });

            const data = await res.json();

            // ⚠️ ajusta esto según tu API
            setEmoji(data.output || data.image || null);

        } catch (error) {
            console.error(error);
        }

        setLoading(false);
    };

    return (
        <div className="flex flex-col items-center gap-6 p-10">

            <h1 className="text-2xl font-bold">
                Generador de Emoji 😎
            </h1>

            {/* INPUT */}
            <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                    if (e.target.files?.[0]) {
                        handleUpload(e.target.files[0]);
                    }
                }}
                className="border p-2 rounded-lg"
            />

            {/* PREVIEW ORIGINAL */}
            {preview && (
                <div className="text-center">
                    <p className="font-semibold">Imagen original</p>
                    <img
                        src={preview}
                        className="w-40 h-40 object-cover rounded-full border"
                    />
                </div>
            )}

            {/* LOADING */}
            {loading && (
                <div className="flex flex-col items-center gap-2">
                    <div className="animate-spin w-10 h-10 border-4 border-black border-t-transparent rounded-full" />
                    <p>Generando emoji...</p>
                </div>
            )}

            {/* RESULTADO */}
            {emoji && !loading && (
                <div className="text-center">
                    <p className="font-semibold">Emoji generado</p>
                    <img
                        src={emoji}
                        className="w-40 h-40 object-cover rounded-full border-4 border-yellow-400"
                    />
                </div>
            )}
        </div>
    );
}