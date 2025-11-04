// UR AarYan Xo - Personal Brand Website

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FaInstagram, FaYoutube, FaTiktok, FaSpotify } from "react-icons/fa";

function App() {
  return (
    <>
      <div className="bg-black text-white min-h-screen font-sans">
        {/* Hero Section */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            UR AarYan Xo
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-pink-400">
            Own Your Vibes
          </p>
          <Button className="mt-6 bg-pink-500 hover:bg-pink-600 rounded-2xl px-6 py-3 text-lg">
            Explore My World
          </Button>
        </section>

        {/* About Section */}
        <section className="py-20 px-6 bg-white text-black">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-lg">
              I'm AarYan, the face behind UR AarYan Xo. I'm building a Gen Z
              lifestyle brand that's all about expression, freedom, and
              self-discovery. Through music, fashion, and vibes — I’m here to
              inspire you to OWN YOUR VIBES.
            </p>
          </div>
        </section>

        {/* Music Section with YouTube Embed */}
        <section className="py-20 px-6 bg-gradient-to-r from-black to-pink-800 text-white text-center">
          <h2 className="text-4xl font-bold mb-6">🎧 My Music</h2>
          <div className="max-w-xs mx-auto aspect-[9/16]">
            <iframe
              src="https://www.youtube.com/embed/kUv06MiAbuE"
              title="URAarYanXo Short"
              className="w-full h-full rounded-xl"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <p className="mt-4 text-gray-300">Click above to watch my vibe!</p>
        </section>

        {/* Lifestyle Brand Section */}
        <section className="py-20 px-6 bg-white text-black">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              🧢 UR AarYan Xo Lifestyle
            </h2>
            <p className="text-lg mb-6">
              Gen Z fashion, drops, and daily aesthetics. Merch coming soon —
              wear your vibes.
            </p>
            <Button className="bg-black text-white hover:bg-gray-800 rounded-xl px-6 py-3 text-lg">
              View Lookbook
            </Button>
          </div>
        </section>

        {/* Gallery Section with Placeholder Images */}
        <section className="py-20 px-6 bg-gray-100 text-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-10 text-center">📸 Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="aspect-square p-0">
                    <img
                      src={`https://source.unsplash.com/400x400/?fashion,genz,${i}`}
                      alt="UR AarYan Xo Vibes"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-6 bg-black text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">📬 Contact Me</h2>
            <p className="mb-4 text-gray-400">Let’s collab, connect or vibe.</p>
            <form className="grid grid-cols-1 gap-4 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Your Name"
                className="p-3 rounded bg-gray-800 text-white placeholder-gray-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="p-3 rounded bg-gray-800 text-white placeholder-gray-500"
              />
              <textarea
                placeholder="Your Message"
                className="p-3 rounded bg-gray-800 text-white placeholder-gray-500"
                rows={4}
              />
              <Button className="bg-pink-600 hover:bg-pink-700 rounded-xl">
                Send
              </Button>
            </form>

            <div className="mt-10 flex justify-center space-x-6 text-2xl">
              <a
                href="https://instagram.com/raut_aryan65"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/@URAarYanXo"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaYoutube />
              </a>
              <a
                href="https://www.tiktok.com/@aryan_nepali65"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaTiktok />
              </a>
              <a
                href="https://open.spotify.com/user/31g64eoizps3ae2fds7i3xfawllq"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaSpotify />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-6 text-sm text-gray-500">
          &copy; 2025 UR AarYan Xo. All rights reserved.
        </footer>
      </div>
    </>
  );
}

export default App;
