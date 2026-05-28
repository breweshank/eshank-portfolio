import React from "react";
import ItemLayout from "./ItemLayout";
import Link from "next/link";

const AboutDetails = () => {
  return (
    <section className="py-20 w-full">

      <div className="grid grid-cols-12 gap-4 xs:gap-6 md:gap-8 w-full">

        {/* ABOUT */}
        <ItemLayout
          className={
            "col-span-full lg:col-span-8 row-span-2 flex-col items-start"
          }
        >

          <h2 className="text-xl md:text-2xl text-left w-full capitalize">

            Architect of Intelligent Systems

          </h2>

          <p className="font-light text-xs sm:text-sm md:text-base leading-7">

            I am Eshank Ryshabh, an Architect of Intelligent Systems
            dedicated to engineering the future through Artificial
            Intelligence, Robotics, and Autonomous Technologies.

            My work exists at the intersection of AI, Computer Vision,
            Embedded Systems, Geospatial Intelligence, and Intelligent
            Automation transforming ambitious ideas into impactful
            technologies capable of solving real-world problems.

            From autonomous AI rovers and robotic systems to
            satellite intelligence, healthcare technologies,
            and smart monitoring applications, I focus on building
            scalable and future-ready intelligent systems.

            Every project I create is driven by innovation,
            curiosity, and the belief that intelligent technology
            can reshape industries, empower humanity, and redefine
            the future of automation.

          </p>

        </ItemLayout>

        {/* PROJECTS */}
        <ItemLayout
          className={
            "col-span-full xs:col-span-6 lg:col-span-4 text-accent"
          }
        >

          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">

            25+

            <sub className="font-semibold text-base ml-2">
              AI & Robotics Projects
            </sub>

          </p>

        </ItemLayout>

        {/* EXPERIENCE */}
        <ItemLayout
          className={
            "col-span-full xs:col-span-6 lg:col-span-4 text-accent"
          }
        >

          <p className="font-semibold w-full text-left text-2xl sm:text-5xl">

            3+

            <sub className="font-semibold text-base ml-2">
              Years of Experience
            </sub>

          </p>

        </ItemLayout>

        {/* SKILLS */}
        <ItemLayout className={"col-span-full"}>

          <img
            className="w-full h-auto"
            src="https://skillicons.dev/icons?i=python,pytorch,tensorflow,opencv,sklearn,fastapi,flask,react,nextjs,nodejs,mongodb,mysql,postgres,docker,kubernetes,aws,firebase,supabase,git,github,linux,bash,cpp,c,js,ts,tailwind,threejs,unity,blender,vscode,arduino,raspberrypi"
            alt="Eshank Skills"
            loading="lazy"
          />

          
        </ItemLayout>
        {/* GITHUB STREAK */}

        <ItemLayout

          className={"col-span-full md:col-span-6 !p-0"}

        >

          <img

            className="w-full h-auto"

            src="https://streak-stats.demolab.com?user=breweshank&theme=dark&hide_border=true&background=EB545400&ring=FEFE5B&currStreakLabel=FEFE5B"

            alt="Eshank Ryshabh"

            loading="lazy"

          />

        </ItemLayout>

        {/* FEATURED PROJECT */}

        <ItemLayout

          className={"col-span-full md:col-span-6"}

        >

          <Link

            href="https://github.com/breweshank"

            target="_blank"

            className="w-full h-full flex flex-col justify-center p-8"

          >

            <h2 className="text-3xl font-bold text-accent mb-4">

              GARUD AI Rover

            </h2>

            <p className="text-sm md:text-base leading-7 text-foreground/80">

              AI-powered autonomous rover for border security

              featuring CNN-based human detection,

              thermal imaging, GPS tracking,

              ESP32 camera streaming,

              and real-time monitoring dashboard.

            </p>

            <div className="flex flex-wrap gap-2 mt-6">

              {[

                "AI",

                "CNN",

                "OpenCV",

                "ESP32",

                "Streamlit",

                "MongoDB",

              ].map((tag) => (

                <span

                  key={tag}

                  className="px-3 py-1 text-xs rounded-md border border-accent"

                >

                  {tag}

                </span>

              ))}

            </div>

          </Link>

        </ItemLayout>

      </div>

    </section>
  );
};

export default AboutDetails;