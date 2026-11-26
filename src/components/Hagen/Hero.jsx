import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '../gsapSetup';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import HeroIllustration from '/src/assets/Untitled design.avif';
import awardLogo from '/src/assets/neuroweb-award-logo.png'
const Hero = () => {
  const heroRef = useRef(null);
  const leftCircleRef = useRef(null);
  const rightCircleRef = useRef(null);
  const navigate = useNavigate();
  const awardRef = useRef(null);

  const headlineRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);
  const text3Ref = useRef(null);

  const disclaimerRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);
  const mobileImageRef = useRef(null);

  const rotatingWordRef = useRef(null);

const rotatingWords = [
  "Anfrage",
  "Buchung",
  "Erstberatung"
];

  const [, setIsXL] = useState(false);

  const handleClick = () => {
    navigate('/website-analyse');
  };

  useEffect(() => {
    const checkWidth = () => setIsXL(window.innerWidth >= 1280);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  useLayoutEffect(() => {
  const ctx = gsap.context(() => {


    // =========================
    // Hintergrund Kreise
    // =========================

    ScrollTrigger.matchMedia({

      "(min-width:1024px)": () => {


        // Floating Loop Desktop

        gsap.to(leftCircleRef.current, {

          y:-220,

          duration:3,

          ease:"sine.inOut",

          repeat:-1,

          yoyo:true

        });


        gsap.to(rightCircleRef.current, {

          y:220,

          duration:3,

          ease:"sine.inOut",

          repeat:-1,

          yoyo:true

        });



        // Scroll Bewegung

        const tl = gsap.timeline({

          scrollTrigger:{

            trigger:heroRef.current,

            start:"top top",

            end:"bottom 5%",

            scrub:0.5

          }

        });



        tl.to(leftCircleRef.current,{

          x:-40,

          opacity:0.8

        });



        tl.to(rightCircleRef.current,{

          x:40,

          opacity:0.8

        },0);



      },



      "(max-width:1023px)":()=>{


        // Mobile keine Bewegung

        gsap.set(
          [
            leftCircleRef.current,
            rightCircleRef.current
          ],
          {
            y:0
          }
        );


        // nur leichte Transparenz

        gsap.to(

          [
            leftCircleRef.current,
            rightCircleRef.current
          ],

          {

            opacity:0.25,

            duration:1,

            scrollTrigger:{

              trigger:heroRef.current,

              start:"top top",

              end:"bottom top",

              scrub:true

            }

          }

        );


      }

    });



  }, heroRef);



  return () => ctx.revert();


}, []);






useLayoutEffect(() => {

  const ctx = gsap.context(() => {



    // =========================
    // Text Animation
    // =========================


    const textRefs = [

      headlineRef,

      text1Ref,

      text2Ref,

      text3Ref,



      ctaRef,

      disclaimerRef,

      awardRef

    ];



    gsap.from(

      textRefs

      .map(ref=>ref.current)

      .filter(Boolean),


      {

        y:50,

        opacity:0,

        duration:1,

        stagger:0.2,

        ease:"power3.out"

      }

    );





    // =========================
    // Desktop Bild
    // =========================


    const imgEl = imageRef.current;



    if(imgEl){


      if(!imgEl.complete){


        const handleLoad = ()=>{


          gsap.from(imgEl,{

            y:50,

            opacity:0,

            duration:1,

            ease:"power3.out"

          });


        };


        imgEl.addEventListener(
          "load",
          handleLoad
        );


      } else {


        gsap.from(imgEl,{

          y:50,

          opacity:0,

          duration:1,

          ease:"power3.out"

        });


      }

    }





    // =========================
    // Mobile Bild
    // =========================


    const mobileImg = mobileImageRef.current;


    if(mobileImg){


      gsap.from(mobileImg,{


        y:30,

        opacity:0,

        duration:0.8,

        ease:"power3.out",

        delay:0.6


      });


    }






    // =========================
    // Rotierendes Wort
    // =========================


    let wordIndex = 0;



    const animateWordChange = ()=>{


      const word = rotatingWordRef.current;



      if(!word) return;




      gsap.to(word,{


        y:-8,

        opacity:0,

        duration:0.25,

        ease:"power2.in",




        onComplete:()=>{



          wordIndex =

          (wordIndex + 1) %

          rotatingWords.length;





          word.textContent =

          rotatingWords[wordIndex];





          gsap.fromTo(

            word,


            {


              y:8,

              opacity:0


            },


            {


              y:0,

              opacity:1,

              duration:0.35,

              ease:"power3.out"


            }


          );



        }



      });



    };





    const interval = setInterval(

      animateWordChange,

      2200

    );






    return ()=>{


      clearInterval(interval);


    };





  }, heroRef);




  return ()=>ctx.revert();



}, []);
  return (
    <>
      {/* Hintergrundkreise */}
      <div className="relative overflow-hidden">
        <span
          ref={leftCircleRef}
          className="fixed will-change-transform w-[300px] h-[300px] blur-[80px] opacity-30 md:opacity-60 sm:w-[350px] sm:h-[350px] sm:blur-[100px] md:w-[400px] md:h-[400px] md:blur-[100px] bottom-[-100px] left-[-35px] rounded-full bg-gradient-to-tr from-[#003566] via-[#001D3D] to-[#00A6FB] z-[-1]"
        />
        <span
          ref={rightCircleRef}
          className="fixed will-change-transform w-[250px] h-[250px] blur-[60px] opacity-60 sm:w-[300px] sm:h-[300px] sm:blur-[80px] md:w-[400px] md:h-[400px] md:blur-[100px] top-[40px] right-[-90px] rounded-full bg-gradient-to-bl from-[#003566] via-[#001D3D] to-[#00A6FB] z-[-1]"
        />
      </div>

      {/* Hero Section */}
      <main
        ref={heroRef}
        className="w-full mt-12 lg:mt-16 xl:mt-30 py-12 sm:py-24 md:py-32 px-4 sm:px-6 xl:px-0"
      >
        <div className="mx-auto w-full max-w-[700px] xl:max-w-[1100px] flex flex-col lg:flex-row gap-10 lg:justify-start lg:items-start xl:text-left md:items-center md:text-center">

          <div className='xl:max-w-[60%]'>

            {/* Badge */}
            <div className="flex mt-2 lg:mt-0 justify-center xl:justify-start mb-4 md:mb-6">
              <div className="inline-flex items-center gap-2 bg-white border-2 border-[#001D3D] rounded-xl px-4 py-2 shadow-[3px_3px_0px_#001D3D] rotate-[-1deg]">
                <span className="text-[13px] md:text-sm font-bold text-[#001D3D] tracking-tight">
                  🔧 Für Handwerker & lokale Betriebe in Hagen
                </span>
              </div>
            </div>

            <h1
  ref={headlineRef}
  className="text-3xl md:text-5xl font-semibold text-black tracking-tight mb-6"
>
  Websites, die Interessenten

  <span className="text-[#003566]">

    {" "}messbar zur{" "}

    <span
      ref={rotatingWordRef}
      className="inline-block"
    >
      Anfrage
    </span>

    <br className="hidden md:block"/>

    {" "}führen.

  </span>

</h1>

            {/* Subtext */}
            <div className="max-w-xl md:mx-auto xl:mx-0 xl:max-w-2xl">

              {/* Mobile only – Kontrollverlust-Winkel */}
              <p
                ref={text1Ref}
                className="md:hidden text-[15px] text-[#000814]/75 mb-5"
              >
              Die meisten Websites sehen gut aus, aber verlieren täglich potenzielle Kunden, weil kein klares System dahinter steckt.
              <br/> <br/>Entscheidend ist nicht das Design, sondern ob deine Website messbar Anfragen erzeugt.
              </p>

              {/* md+ only */}
              <p
                ref={text2Ref}
                className="hidden md:block text-lg xl:text-xl text-[#000814] mb-4 font-semibold"
              >
                Viele Unternehmen in Hagen haben eine Website, aber kaum eine davon
                bringt regelmäßig & messbar neue Anfragen rein.
              </p>

              <p ref={text3Ref} className="hidden md:block text-[15px] xl:text-[1.05rem] text-[#000814]/85 mb-5">
                Wer kein System dahinter hat, bleibt auf Empfehlungen angewiesen
                und weiß nie, wie viele Aufträge nächsten Monat tatsächlich kommen könnten.
              </p>



            </div>

            {/* CTA */}
            <div
              ref={ctaRef}
              className="mt-10 flex gap-2 md:items-center md:justify-center xl:items-start xl:justify-start"
            >
              <button
                onClick={handleClick}
                className="px-5 py-2.5 cursor-pointer text-white bg-[#001D3D] flex items-center gap-2 justify-center rounded shadow-md border-2 transform hover:-translate-y-1 transition border-[#003566] hover:border-[#001D3D]"
              >
                🔍 Kostenlose Website-Analyse <FaArrowRight />
              </button>
            </div>

            <p
              ref={disclaimerRef}
              className="text-[13px] md:text-sm mt-3 text-black/40"
            >
              Unverbindlich · 15 Minuten · Keine Vorbereitung nötig
            </p>
            <div ref={awardRef} className="mt-4 flex md:justify-center xl:justify-start">

            <a
              href="https://wirkungswerk.de/award/gewinner-2026/#:~:text=Franco%20Cipolla%20%E2%80%93%20Webdesign%20&%20Digitale%20Kundengewinnung"
              target="_blank"
              rel="noopener noreferrer"
              className="flex hover:underline items-center gap-2 max-w-full"
            >

              <img
                src={awardLogo}
                alt="Neuroweb Award"
                className="h-6 sm:h-6 md:h-6 w-auto object-contain "
              />

              <span className="text-[13px]  hover:underline-offset-1 transition  underline-offset-4 underline  sm:text-[13px] md:text-sm text-black/50 font-medium leading-tight">
                Ausgezeichnet beim Neuro Web Award 2026
              </span>

            </a>

          </div>

            {/* Bild + Badges – nur Mobile */}
            <div
              ref={mobileImageRef}
              className="block md:hidden mt-10 w-full"
            >
              <div className="relative max-w-[420px] mx-auto">
                <img
                  src={HeroIllustration}
                  alt="Franco Cipolla – Webdesigner für Hagen – Websites für mehr Kundenanfragen"
                  className="w-full rounded-2xl"
                  loading="eager"
  fetchPriority="high"
  decoding="async"
                />

                {/* Badge linke Schulter – Augenhöhe */}
                <div className="absolute" style={{ top: '30%', left: '-12px' }}>
                  <div className="inline-flex items-center gap-1.5 bg-white border-2 border-[#001D3D] rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_#001D3D] rotate-[-2deg]">
                    <span className="text-[11px] font-bold text-[#001D3D] whitespace-nowrap">📈 Mehr Anfragen</span>
                  </div>
                </div>

                {/* Badge rechte Schulter – Augenhöhe */}
                <div className="absolute" style={{ top: '30%', right: '-12px' }}>
                  <div className="inline-flex items-center gap-1.5 bg-white border-2 border-[#001D3D] rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_#001D3D] rotate-[2deg]">
                    <span className="text-[11px] font-bold text-[#001D3D] whitespace-nowrap">📍 Lokal bei Google</span>
                  </div>
                </div>

                {/* Badge unten mittig */}
                <div className="absolute" style={{ bottom: '20px', left: '50%', transform: 'translateX(-50%)' }}>
                  <div className="inline-flex items-center gap-1.5 bg-white border-2 border-[#001D3D] rounded-xl px-3 py-1.5 shadow-[2px_2px_0px_#001D3D] rotate-[-1deg]">
                    <span className="text-[11px] font-bold text-[#001D3D] whitespace-nowrap">🛡️ DSGVO-konform</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Illustration – nur Desktop (xl+) */}
                    <div className="hidden xl:flex flex-1 justify-center lg:justify-end pt-6 lg:pt-0 relative">
                      <img
                        ref={imageRef}
                        src={HeroIllustration}
                        alt="Franco Cipolla – Webdesigner aus Ennepetal – Website für mehr Kundenanfragen in Wuppertal"
                        className="w-full rounded-2xl max-w-[600px]"
                        loading="eager"
            fetchpriority="high"
            decoding="async"
                      />

                      <div className="absolute top-0 left-60">
                        <div className="inline-flex items-center gap-2 bg-white border-2 border-[#001D3D] rounded-xl px-4 py-2 shadow-[3px_3px_0px_#001D3D] rotate-[2deg]">
                          <span className="text-[12px] font-bold text-[#001D3D] whitespace-nowrap">📈 Mehr Anfragen</span>
                        </div>
                      </div>

                      <div className="absolute bottom-6 right-6">
                        <div className="inline-flex items-center gap-2 bg-white border-2 border-[#001D3D] rounded-xl px-4 py-2 shadow-[3px_3px_0px_#001D3D] rotate-[-2deg]">
                          <span className="text-[12px] font-bold text-[#001D3D] whitespace-nowrap">🛡️ DSGVO-konform</span>
                        </div>
                      </div>

                      <div className="absolute top-1/2 -translate-y-1/2 left-1">
                        <div className="inline-flex items-center gap-2 bg-white border-2 border-[#001D3D] rounded-xl px-4 py-2 shadow-[3px_3px_0px_#001D3D] rotate-[1.5deg]">
                          <span className="text-[12px] font-bold text-[#001D3D] whitespace-nowrap">📍 Lokal bei Google auffindbar</span>
                        </div>
                      </div>
                    </div>

        </div>
      </main>
    </>
  );
};

export default Hero;
