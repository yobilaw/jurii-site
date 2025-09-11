"use client";

import { useRef } from "react";
import type { StaticImageData } from "next/image";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "./ui/dialog";

interface ModalVideoProps {
  thumb: StaticImageData | string;
  thumbWidth: number;
  thumbHeight: number;
  thumbAlt: string;
  video: string;
  videoWidth: number;
  videoHeight: number;
}

export default function ModalVideo({
  thumb,
  thumbWidth,
  thumbHeight,
  thumbAlt,
  video,
  videoWidth,
  videoHeight,
}: ModalVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative">
      <Dialog>
        <DialogTrigger asChild>
          <button
            className="group relative flex items-center justify-center rounded-2xl focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Watch the video"
            data-aos="fade-up"
            data-aos-delay={200}
          >
            <figure className="relative overflow-hidden rounded-2xl before:absolute before:inset-0 before:-z-10 before:bg-linear-to-br before:from-foreground before:via-background/70 before:bg-foreground">
              <Image
                className="opacity-50 grayscale"
                src={thumb}
                width={thumbWidth}
                height={thumbHeight}
                priority
                alt={thumbAlt}
              />
            </figure>

            {/* Play icon */}
            <span className="pointer-events-none absolute p-2.5 before:absolute before:inset-0 before:rounded-2xl before:bg-gray-950 before:duration-300 group-hover:before:scale-110">
              <span className="relative flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width={20}
                  height={20}
                  fill="none"
                >
                  <path
                    fill="url(#pla)"
                    fillRule="evenodd"
                    d="M10 20c5.523 0 10-4.477 10-10S15.523 0 10 0 0 4.477 0 10s4.477 10 10 10Zm3.5-10-5-3.5v7l5-3.5Z"
                    clipRule="evenodd"
                  />
                  <defs>
                    <linearGradient
                      id="pla"
                      x1={10}
                      x2={10}
                      y1={0}
                      y2={20}
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#3dffb5" />
                      <stop offset={1} stopColor="#3dffb5" stopOpacity=".72" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="text-md font-medium leading-tight text-background pr-1">
                  Watch Demo
                  {/* 
                  <span className="text-secondary"> - </span>
                  3:47
                  */}
                </span>
              </span>
            </span>
          </button>
        </DialogTrigger>

        <DialogContent className="bg-transparent p-0 overflow-hidden sm:max-w-3xl">
          <video
            className="w-full h-full"
            ref={videoRef}
            width={videoWidth}
            height={videoHeight}
            loop
            controls
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </DialogContent>
      </Dialog>
    </div>
  );
}
