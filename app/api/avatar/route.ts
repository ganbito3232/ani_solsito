export async function POST(req: Request) {
    const body = await req.json();

    const response = await fetch("https://api.goenhance.ai/api/v1/imagefaceswap/generate", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${process.env.GOENHANCE_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            args: {
                reference_img: body.image, // tu imagen
                source_img: body.image, // puedes usar la misma si solo quieres estilizar
            },
            type: "mx-image-face-swap",
        }),
    });

    const data = await response.json();

    return Response.json(data);
}