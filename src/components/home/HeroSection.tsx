
import { useEffect, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";
import ScrollAnimate from "../ScrollAnimate";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);
  const earthContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Initialize 3D Earth animation
    if (earthContainerRef.current) {
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/three@0.132.2/build/three.min.js";
      script.async = true;
      
      script.onload = () => {
        // Load and initialize earth animation after Three.js loads
        const initEarth = document.createElement("script");
        initEarth.innerHTML = `
          // Earth animation
          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
          
          const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
          renderer.setSize(window.innerWidth, window.innerHeight);
          renderer.setClearColor(0x000000, 0);
          
          const earthContainer = document.getElementById('earth-container');
          if (earthContainer) {
            earthContainer.appendChild(renderer.domElement);
          
            // Create earth sphere
            const geometry = new THREE.SphereGeometry(2, 64, 64);
            
            // Load earth texture
            const textureLoader = new THREE.TextureLoader();
            const earthTexture = textureLoader.load('https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?q=80&w=1974&auto=format&fit=crop');
            const earthBumpMap = textureLoader.load('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop');
            const earthSpecMap = textureLoader.load('https://images.unsplash.com/photo-1636953056323-9c09fdd74fa6?q=80&w=1760&auto=format&fit=crop');
            
            const material = new THREE.MeshPhongMaterial({
              map: earthTexture,
              bumpMap: earthBumpMap,
              bumpScale: 0.1,
              specularMap: earthSpecMap,
              specular: new THREE.Color(0x4499ff),
              shininess: 15,
              transparent: true,
              opacity: 0.9
            });
            
            const earth = new THREE.Mesh(geometry, material);
            scene.add(earth);
            
            // Add ambient light
            const ambientLight = new THREE.AmbientLight(0x404040, 1.2);
            scene.add(ambientLight);
            
            // Add directional light
            const directionalLight = new THREE.DirectionalLight(0x8866ff, 1);
            directionalLight.position.set(5, 3, 5);
            scene.add(directionalLight);
            
            camera.position.z = 5;
            
            // Handle resize
            window.addEventListener('resize', () => {
              const width = window.innerWidth;
              const height = window.innerHeight;
              renderer.setSize(width, height);
              camera.aspect = width / height;
              camera.updateProjectionMatrix();
            });
            
            // Animation loop
            const animate = () => {
              requestAnimationFrame(animate);
              
              earth.rotation.y += 0.002;
              earth.rotation.x = 0.2;
              
              renderer.render(scene, camera);
            };
            
            animate();
          }
        `;
        document.body.appendChild(initEarth);
      };
      
      document.body.appendChild(script);
    }
    
    return () => {
      // Clean up
      const scripts = document.querySelectorAll("script");
      scripts.forEach(script => {
        if (script.src.includes("three") || script.innerHTML.includes("earth")) {
          document.body.removeChild(script);
        }
      });
    };
  }, []);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden relative">
      {/* 3D Earth Background */}
      <div 
        id="earth-container" 
        ref={earthContainerRef}
        className="absolute inset-0 z-0 opacity-40"
      ></div>
      
      <div className="container relative z-10 mx-auto px-4 text-center">
        <div 
          className={`transition-all duration-700 transform ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs tracking-wider bg-accent/20 text-accent mb-6">
            NEXT GENERATION OF CRYPTO TRADING
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-white to-white/70 bg-clip-text">
            Trade Smarter with <span className="text-accent">AI-Powered</span> Crypto Insights
          </h1>
          <p className="text-lg md:text-xl opacity-80 max-w-3xl mx-auto mb-10">
            Lunexa combines artificial intelligence with cutting-edge trading strategies to help you maximize your crypto investments with precision and ease.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            <a href="/#pricing" className="neuro-button group">
              Get Started <ArrowRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" size={16} />
            </a>
            <a href="/#how-it-works" className="flex items-center text-sm text-foreground/70 hover:text-foreground transition-colors">
              Learn how it works <ArrowRight className="inline-block ml-1" size={14} />
            </a>
          </div>
        </div>

        <ScrollAnimate threshold={0.1}>
          <div className="mt-16 md:mt-20 relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-radial from-accent/20 to-transparent opacity-70 blur-3xl rounded-full"></div>
            <div className="relative rounded-lg border border-white/10 shadow-2xl overflow-hidden aspect-[16/9]">
              <img 
                src="https://img.freepik.com/free-vector/futuristic-crypto-trading-platform-concept_23-2149206950.jpg" 
                alt="Lunexa AI Crypto Trading Dashboard" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </ScrollAnimate>
      </div>
    </section>
  );
};

export default HeroSection;
