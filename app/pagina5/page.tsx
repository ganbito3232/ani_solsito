"use client";

import { useState } from "react";

export default function SobreFinal() {
    const [open, setOpen] = useState(false);
    const [showQuestion, setShowQuestion] = useState(false);

    return (
        <div className="flex items-center justify-center min-h-screen bg-orange-100">

            {!open ? (
                <div
                    onClick={() => setOpen(true)}
                    className="cursor-pointer transition transform hover:scale-110 duration-300"
                >
                    {/* SOBRE ROJO */}
                    <div className="w-80 h-56 bg-orange-500 relative rounded-xl shadow-2xl">

                        <div
                            className="absolute top-0 left-0 w-0 h-0
              border-l-[160px] border-l-transparent
              border-r-[160px] border-r-transparent
              border-t-[100px] border-t-orange-700"
                        ></div>

                        <p className="absolute bottom-4 w-full text-center text-white font-bold text-lg">
                            Abrir Sobre 💌
                        </p>

                    </div>
                </div>
            ) : (

                <div className="animate-fadeIn bg-white max-w-xl p-10 rounded-2xl shadow-2xl text-center">

                    <h1 className="text-3xl font-bold text-orange-500 mb-6">
                        El último sobre ✉️
                    </h1>

                    <p className="text-gray-700 text-lg leading-relaxed">
                        Todo esto tiene un sentido para mí...
                    </p>

                    <p className="mt-4 text-gray-700 text-lg">
                        Porque por mandarte ese mensaje de <b>"guapa"</b> nuestros caminos
                        pudieron cruzarse.
                    </p>

                    <p className="mt-4 text-gray-700 text-lg">
                        Cuando te vi por primera vez cambiaste mi vida y me enamoré de ti.
                    </p>

                    <p className="mt-4 text-gray-700 text-lg">
                        Salimos un día cualquiera... pero fue especial y hermoso,
                        como todos los días que paso contigo.
                    </p>

                    <p className="mt-4 text-gray-700 text-lg">
                        Y no quiero estar más separado de ti.
                    </p>

                    {!showQuestion && (
                        <button
                            onClick={() => setShowQuestion(true)}
                            className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition"
                        >
                            Te tengo una pregunta... aprieta aquí
                        </button>
                    )}

                    {showQuestion && (
                        <h2 className="mt-8 text-2xl font-bold text-orange-600 animate-fadeIn">
                            Ahora mírame a los ojos directamente ❤️
                        </h2>
                    )}

                </div>
            )}
        </div>
    );
}