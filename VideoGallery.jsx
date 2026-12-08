
"use client";

import { useEffect, useRef } from "react";
import "./VideoGallery.css";

const projects = [
  {
    id: 1,
    title: "Project One",
    category: "Reels & Short-form",
    video: "/videos/video1.mp4",
  },
  {
    id: 2,
    title: "Project Two",
    category: "Creative Editing",
    video: "/videos/video2.mp4",
  },
  {
    id: 3,
    title: "Project Three",
    category: "Brand Content",
    video: "/videos/video3.mp4",
  },
  {
    id: 4,
    title: "Project Four",
    category: "Social Media",
    video: "/videos/video4.mp4",
  },
];

export default function VideoGallery() {
  const galleryRef = useRef(null);

  useEffect(() => {
    const videos = galleryRef.current?.querySelectorAll("video");

    if (!videos) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    videos.forEach((video) => observer.observe(video));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="video-gallery" ref={galleryRef}>
      <div className="gallery-heading">
        <h2>Selected Work</h2>
        <p>A collection of things I've been creating.</p>
      </div>

      <div className="video-grid">
        {projects.map((project) => (
          <div className="video-card" key={project.id}>
            <div className="video-wrapper">
              <video
                src={project.video}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>

            <div className="project-info">
              <h3>{project.title}</h3>
              <span>{project.category}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
