import type { IconType } from "react-icons";
import {
  FaDiscord,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
  FaReddit,
  FaTelegram,
  FaThreads,
  FaWhatsapp,
  FaX,
  FaXTwitter,
} from "react-icons/fa6";
import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiArrowUpRight,
  HiCalendarDays,
  HiEnvelope,
  HiOutlineDocument,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineGlobeAsiaAustralia,
  HiOutlineLink,
  HiOutlineRocketLaunch,
} from "react-icons/hi2";
import {
  PiBookBookmarkDuotone,
  PiGridFourDuotone,
  PiHouseDuotone,
  PiImageDuotone,
  PiUserCircleDuotone,
} from "react-icons/pi";

import { SiCanva, SiFigma, SiNextdotjs, SiPrisma, SiTypescript } from "react-icons/si";

declare module "@once-ui-system/core" {
  interface IconLibraryOverrides {
    arrowUpRight: true;
    arrowRight: true;
    email: true;
    globe: true;
    person: true;
    grid: true;
    book: true;
    openLink: true;
    calendar: true;
    home: true;
    gallery: true;
    discord: true;
    eye: true;
    eyeOff: true;
    github: true;
    linkedin: true;
    x: true;
    twitter: true;
    threads: true;
    arrowUpRightFromSquare: true;
    document: true;
    rocket: true;
    typescript: true;
    nextjs: true;
    prisma: true;
    canva: true;
    figma: true;
    facebook: true;
    pinterest: true;
    whatsapp: true;
    reddit: true;
    telegram: true;
    instagram: true;
  }
}

export const iconLibrary = {
  arrowUpRight: HiArrowUpRight,
  arrowRight: HiArrowRight,
  email: HiEnvelope,
  globe: HiOutlineGlobeAsiaAustralia,
  person: PiUserCircleDuotone,
  grid: PiGridFourDuotone,
  book: PiBookBookmarkDuotone,
  openLink: HiOutlineLink,
  calendar: HiCalendarDays,
  home: PiHouseDuotone,
  gallery: PiImageDuotone,
  discord: FaDiscord,
  eye: HiOutlineEye,
  eyeOff: HiOutlineEyeSlash,
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaX,
  twitter: FaXTwitter,
  threads: FaThreads,
  arrowUpRightFromSquare: HiArrowTopRightOnSquare,
  document: HiOutlineDocument,
  rocket: HiOutlineRocketLaunch,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  prisma: SiPrisma,
  canva: SiCanva,
  figma: SiFigma,
  facebook: FaFacebook,
  pinterest: FaPinterest,
  whatsapp: FaWhatsapp,
  reddit: FaReddit,
  telegram: FaTelegram,
  instagram: FaInstagram,
} satisfies Record<string, IconType>;

export type IconLibrary = typeof iconLibrary;
export type IconName = keyof IconLibrary;
