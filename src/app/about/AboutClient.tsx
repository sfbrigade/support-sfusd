"use client";

import Image from "next/image";
import ContactUs from "@/components/ContactUs";
import { useState } from "react";
import { blurDataURL } from "@/lib/imageConfig";

const member_list = [
  {
    name: "Julia Gitis",
    role: "Project Lead",
    url: "https://www.linkedin.com/in/juliagoolia/",
    img: "/about/members/julia_gitis.png",
    pet: "/about/pets/julia_gitis_pet.png",
    pet_info: "Julia's pets",
    pet_name: "Astra and Mia Jelly Belly Catsy",
  },
  {
    name: "Brandon Cruz-Youll",
    role: "Tech Project Manager, Software Developer",
    url: "https://www.linkedin.com/in/brandon-cruzyoull/",
    img: "/about/members/brandon_cruz_youll.png",
    pet: "/about/pets/brandon_cruz_youll_pet.png",
    pet_info: "Brandon's pets",
    pet_name: "Booker and Skyler",
  },
  {
    name: "Emi Fogg",
    role: "UX Researcher",
    url: "https://www.linkedin.com/in/emi-fogg/",
    img: "/about/members/emi_fogg.png",
    pet: "/about/pets/emi_fogg_pet.png",
    pet_info: "Emi's pet",
    pet_name: "Buzzer",
  },
  {
    name: "Kira Bronston",
    role: "UX Researcher",
    url: "https://www.linkedin.com/in/kirabronston/",
    img: "/about/members/kira_bronston.png",
    pet: "/about/pets/kira_bronston_pet.jpg",
    pet_info: "Kira's pets",
    pet_name: "Coco and Molly",
  },
  {
    name: "Jesse Wang",
    role: "Product Designer",
    url: "https://www.linkedin.com/in/jesse-wang-/",
    img: "/about/members/jesse_wang.png",
    pet: "/about/pets/jesse_wang_pet.jpg",
    pet_info: "Jesse's pets",
    pet_name: "Nala and Luna",
  },
  {
    name: "Vince Shuali",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/vincentshuali/",
    img: "/about/members/vince_shuali.jpeg",
    pet: "/about/pets/vince_shuali_pet.png",
    pet_info: "Vince's pets",
    pet_name: "Loki and Thor",
  },
  {
    name: "Matt Gianni",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/mattgianni/",
    img: "/about/members/matt_gianni.png",
    pet: "/about/pets/matt_gianni_pet.png",
    pet_info: "Matt's pet",
    pet_name: 'Archie (nickname "Barch")',
  },
  {
    name: "Alena Vinogradova",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/alena-vinogradova-frntend/",
    img: "/about/members/alena_vinogradova.jpeg",
    pet: "/about/pets/alena_vinogradova_pet.png",
    pet_info: "Alena's pet",
    pet_name: "Kalych",
  },
  {
    name: "Katherine Chai",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/katherine-chai-569a7932b/",
    img: "/about/members/katherine_chai.jpg",
    pet: "/about/pets/katherine_chai_pet.png",
    pet_info: "Katherine's pet",
    pet_name: "Coffee",
  },
  {
    name: "Rory Partalis",
    role: "Project Manager",
    url: "https://www.linkedin.com/in/rpartalis/",
    img: "/about/members/rory_portalis.png",
    pet: "/about/pets/rory_partalis_plants.png",
    pet_info: "Rory's plants",
    pet_name: "Basil, Thyme, Dill, and Pepper",
  },
];
const pastContributors = [
  {
    name: "Hamilton Truong",
    link: "https://www.linkedin.com/in/hamiltontruong/",
  },
  {
    name: "Megan Vyenielo",
    link: "https://www.linkedin.com/in/megan-vyenielo-swe/",
  },
  { name: "Louis Kim", link: "https://www.linkedin.com/in/louiskim010/" },
  { name: "Joshua Lee", link: "https://www.linkedin.com/in/joshua-lee-sf/" },
  { name: "Bruna Lee", link: "https://www.linkedin.com/in/brunalee/" },
  {
    name: "PJ Ekhator",
    link: "https://www.linkedin.com/in/oghogho-ekhator-osagiede-ma/",
  },
  { name: "Bai Pai", link: "https://www.linkedin.com/in/baipai/" },
  {
    name: "Liv Cornfield",
    link: "https://www.linkedin.com/in/olivia-cornfield-959455a1/",
  },
  {
    name: "Kimberly Kono",
    link: "https://www.linkedin.com/in/kimberlykonophd/",
  },
  {
    name: "Pablo Gomez Echegaray",
    link: "https://www.linkedin.com/in/pablogomezechegaray/",
  },
  { name: "Robby Taine", link: "https://www.linkedin.com/in/rtaine/" },
  {
    name: "Nick Visutsithiwong",
    link: "https://www.linkedin.com/in/nickvisut/",
  },
  {
    name: "Melinda Kreuser",
    link: "https://www.linkedin.com/in/melindakreuser/",
  },
  {
    name: "Amara Mir",
    role: "UX Researcher",
    url: "https://www.linkedin.com/in/amara-mir/",
    img: "/about/members/amara_mir.png",
  },
  {
    name: "Iryna Trush",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/trushmi/",
    img: "/about/members/iryna_trush.png",
  },
  {
    name: "Giovanni Rojas",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/giorojas/",
    img: "/about/members/giovanni_rojas.png",
  },
  {
    name: "James Davis",
    role: "Product Designer",
    url: "https://www.linkedin.com/in/james-davis-design/",
    img: "/about/members/james_davis.png",
  },
  {
    name: "Jackson Tran",
    role: "Software Developer",
    url: "https://www.linkedin.com/in/jacksontran1/",
    img: "/about/members/jackson_tran.png",
  },
];
const partnerList = [
  {
    name: "San Francisco Education Fund",
    img: "/about/ed_fund_logo.png",
    link: "https://sfedfund.org/",
  },
  {
    name: "826 Valencia",
    img: "/about/826_valencia.png",
    link: "https://826valencia.org/",
  },
  {
    name: "Mission Bit",
    img: "/about/mission_bit_logo.jpg",
    link: "https://missionbit.org/",
  },
  {
    name: "Good Neighbor Lab",
    img: "/about/good_neighbor_lab_logo.png",
    link: "https://www.goodneighborlab.org/",
  },
];

export default function AboutClient() {
  const [showContactForm, setShowContactForm] = useState(false);
  const handleOpen = () => setShowContactForm(true);
  const handleClose = () => setShowContactForm(false);

  return (
    <main>
      {/* The navbar is pushed down by the beta banner; pad by the same
          offset so it doesn't cover the heading (as SurveyClient does). */}
      <div
        className="flex flex-col items-center gap-8 bg-[#88B6FF] pb-8 md:px-36"
        style={{ paddingTop: "calc(var(--navbar-top-offset, 0px) + 2rem)" }}
      >
        <h1 className="text-center text-4xl font-medium max-lg:text-3xl max-md:text-2xl">
          Hello! We&apos;re Support SF Schools
        </h1>
        <Image
          src="/about-graphic.png"
          alt="Support SF Schools illustration"
          className="w-10/12 lg:w-6/12"
          width={2737}
          height={930}
          // Keep in sync with md:px-36 on the parent and the w-10/12 / lg:w-6/12 widths
          sizes="(min-width: 1024px) calc(50vw - 144px), (min-width: 768px) calc(83.33vw - 240px), 83.33vw"
          priority
        />
      </div>
      <div className="mx-auto flex max-md:px-8 md:w-5/6 lg:w-4/6">
        <div className="flex flex-col items-center gap-4 py-8 md:py-12">
          <div className="flex flex-col gap-4 max-md:text-sm">
            <p>
              Support SF Schools is a project run by{" "}
              <a
                href="https://www.sfcivictech.org/about"
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                SF Civic Tech
              </a>{" "}
              (formerly Code for San Francisco). Our all-volunteer team includes
              teachers, designers, engineers, researchers, and community
              members. We started working together in 2022 to make it easier for
              San Francisco residents to support their local public schools.
            </p>
            <p>
              Our goal is to strengthen communities and neighborhoods by
              connecting people with their local schools. Following a community
              schools model, people who live near a school can
              {
                " support and be part of the school community, even if they aren't parents of current students. "
              }
              We have talked to hundreds of people who live in San Francisco,
              who are willing to volunteer and support local schools, and who
              wish they were more connected to the schools in their
              neighborhoods. These include tech workers, former classroom
              teachers, SFUSD alumni, parents of alumni, retirees, and people
              from all backgrounds who believe in the power of education to
              change lives.
            </p>
            <p>
              This website is in beta and is a work in progress. We are open to
              feedback and always looking for volunteers to join our effort. We
              meet Wednesday evenings on Zoom.
            </p>
          </div>

          <h2 className="text-xl font-semibold text-[#272728]">Team:</h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-8">
            {member_list.map((member) => (
              <a
                href={member.url}
                target="_blank"
                className={
                  "group flex justify-center" +
                  (!member.url ? " cursor-default" : "")
                }
                key={member.name}
                onClick={(e) => {
                  if (!member.url) {
                    e.preventDefault();
                  }
                }}
              >
                <div className="w-36 text-sm">
                  {member.img ? (
                    member.pet ? (
                      <div
                        className="mb-2 aspect-square w-full"
                        style={{ perspective: "1000px" }}
                      >
                        <div className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                          <div className="absolute inset-0 [backface-visibility:hidden]">
                            <Image
                              src={member.img}
                              alt={`${member.name} photo`}
                              className="h-full w-full rounded-lg rounded-tl-[36px] object-cover"
                              width={1000}
                              height={1000}
                              placeholder="blur"
                              blurDataURL={blurDataURL}
                            />
                          </div>
                          <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                            <Image
                              src={member.pet}
                              alt={`${member.name}'s pet`}
                              className="h-full w-full rounded-lg rounded-tl-[36px] object-cover"
                              width={1000}
                              height={1000}
                              placeholder="blur"
                              blurDataURL={blurDataURL}
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={member.img}
                        alt={`${member.name} photo`}
                        className={
                          "mb-2 rounded-lg rounded-tl-[36px]" +
                          (member.url
                            ? " group-hover:outline-#272728 outline-none outline-offset-[-4px] transition-all group-hover:outline-2 group-hover:outline-offset-2"
                            : "")
                        }
                        width={1000}
                        height={1000}
                        placeholder="blur"
                        blurDataURL={blurDataURL}
                      />
                    )
                  ) : (
                    <div className="bg-#272728 mb-2 aspect-square w-full rounded-lg rounded-tl-[36px]"></div>
                  )}

                  {member.pet && member.pet_info ? (
                    <>
                      <p
                        className={
                          "font-semibold group-hover:hidden " +
                          (member.url ? "group-hover:underline" : "")
                        }
                      >
                        {member.name}
                      </p>
                      <p className="hidden font-semibold group-hover:block">
                        {member.pet_info}
                      </p>
                    </>
                  ) : (
                    <p
                      className={
                        "font-semibold " +
                        (member.url ? "group-hover:underline" : "")
                      }
                    >
                      {member.name}
                    </p>
                  )}
                  {member.pet && member.pet_name ? (
                    <>
                      <p className="font-medium group-hover:hidden">
                        {member.role}
                      </p>
                      <p className="hidden font-medium group-hover:block">
                        {member.pet_name}
                      </p>
                    </>
                  ) : (
                    <p className="font-medium">{member.role}</p>
                  )}
                </div>
              </a>
            ))}
          </div>
          <div className="my-4 text-center">
            <h2 className="text-lg font-semibold text-[#272728]">
              Our Partners:
            </h2>
            <div className="mt-2">
              <div className="flex flex-wrap justify-center gap-x-8">
                {partnerList.map((partner) =>
                  partner.link ? (
                    <a
                      href={partner.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=""
                      key={partner.name}
                    >
                      <Image
                        src={partner.img}
                        width={300}
                        height={200}
                        alt={`${partner.name} Logo`}
                      />
                    </a>
                  ) : (
                    <div className="cursor-default" key={partner.name}>
                      <Image
                        src={partner.img}
                        alt={partner.name + " Logo"}
                        width={300}
                        height={200}
                      />
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-center text-lg font-medium text-[#272728] md:text-xl">
              {" "}
              With thanks to the following folks for their past contributions:
            </h2>
            <div className="p-2 text-center">
              {pastContributors.map((contributor, index) => (
                <span key={index}>
                  <a
                    href={contributor.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    {contributor.name}
                  </a>
                  {index < pastContributors.length - 1 && ", "}
                </span>
              ))}
            </div>
          </div>
          <footer className="flex items-center justify-center">
            <button
              onClick={handleOpen}
              className="font-semibold text-[#272728] hover:underline"
            >
              Contact Us
            </button>
            {showContactForm && <ContactUs handleClose={handleClose} />}
          </footer>
        </div>
      </div>
    </main>
  );
}
