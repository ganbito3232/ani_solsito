"use client";

import { useState } from "react";

export default function Sobre3() {
    const [open, setOpen] = useState(false);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray">

            {!open ? (
                <div
                    onClick={() => setOpen(true)}
                    className="cursor-pointer transition transform hover:scale-110 duration-300"
                >
                    {/* SOBRE ROJO */}
                    <div className="w-80 h-56 bg-gray-500 relative rounded-xl shadow-2xl">

                        {/* tapa */}
                        <div
                            className="absolute top-0 left-0 w-0 h-0
              border-l-[160px] border-l-transparent
              border-r-[160px] border-r-transparent
              border-t-[100px] border-t-gray-700"
                        ></div>

                        <p className="absolute bottom-4 w-full text-center text-white font-bold text-lg">
                            Abrir Sobre 💌
                        </p>

                    </div>
                </div>
            ) : (
                <div className="animate-fadeIn bg-white max-w-lg p-10 rounded-2xl shadow-2xl text-center">

                    <h1 className="text-3xl font-bold text-gray-800 mb-6">
                        Sobre N°3 ✉️
                    </h1>

                    <p className="text-gray-700 text-lg leading-relaxed">
                        Hubo un día donde comimos sushi juntos...
                    </p>

                    <p className="mt-4 text-gray-700 text-lg">
                        Pero esta vez no fue solo pasar a comprar.
                    </p>

                    <p className="mt-6 text-2xl font-semibold text-gray-900">
                        ¿Qué día comimos sushi
                        pero nos sentamos a comer? 🍣
                    </p>

                    <p className="mt-8 text-gray-500">
                        Ese número es el tercer número del candado 🔐
                    </p>

                </div>
            )}
        </div>
    );
}