"use client";
import { getImagePath } from "@/src/utils";
import { CldUploadWidget } from "next-cloudinary"
import Image from "next/image";
import { useState } from "react";
import { TbPhotoPlus } from 'react-icons/tb'

interface Props {
    image: string | undefined
}


export const ImageUpload = ({image} : Props) => {

    const [imageUrl, setImageUrl] = useState("");


  return (
        <CldUploadWidget 
            uploadPreset="xgnziicr" 
            options={{
                maxFiles: 1
            }}
            onSuccess={(result, { widget }) => {
                if(result.event === "success" && typeof result.info !== "string" && result.info) {
                    setImageUrl(result.info.secure_url);
                    widget.close();
                }
            }}
        >
            {
                ({open}) => (
                    <>
                        <div className="space-y-2">
                            <label className="text-slate-800">Imagen del Producto</label>
                            <div 
                                onClick={() => open()}
                                className="cursor-pointer relative hover:opacity-60 h-50 transition-all border border-neutral-300 flex flex-col justify-center items-center gap-4 text-neutral-400 bg-slate-100">
                                <TbPhotoPlus size={50} />
                                 <p>Agregar Imagen</p>

                                 {
                                    imageUrl && (
                                        <div
                                            className="absolute inset-0 w-full h-full"
                                        >
                                                <Image
                                                    fill
                                                    style={{ objectFit: "contain" }}
                                                    src={getImagePath(imageUrl)}
                                                    alt="Imagen del Producto"
                                                />

                                        </div>

                                    )
                                 }
                            </div>
                        </div>

                        {
                            (image && !imageUrl)  && (
                                <div className="space-y-4">
                                    <label htmlFor="">Imagen Actual</label>
                                    <div className="relative w-64 h-64">
                                        <Image
                                            fill
                                            style={{ objectFit: "contain" }}
                                            src={getImagePath(image)}
                                            alt="Imagen del Producto"
                                        />
                                    </div>
                                </div>

                            )
                        }
                        <input
                            type="hidden"
                            name="image"
                            defaultValue={imageUrl ? imageUrl : image}
                        />
                    </>
                )
            }
        </CldUploadWidget>
  )
}
