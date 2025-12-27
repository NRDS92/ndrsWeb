import React, { useState, useRef, useLayoutEffect } from "react";
import CarrouselGallery from "./gallery/CarrouselGallery";

import Img1 from "../assets/GalleryImg/gallery1.webp";
import Img2 from "../assets/GalleryImg/gallery2.webp";
import Img3 from "../assets/GalleryImg/gallery3.webp";
import Img4 from "../assets/GalleryImg/gallery4.webp";
import Img5 from "../assets/GalleryImg/gallery5.webp";


const GalleryData = [Img1, Img2, Img3, Img4, Img5];

export default function ImgGalery() {

    return(
        <div className="w-full h-full flex justify-center items-center ">
            <CarrouselGallery data={GalleryData} />
        </div>
        
    )
    
}