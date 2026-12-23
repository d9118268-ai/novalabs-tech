export interface Project {
  name: string;
  description: string;
  image: string;
  url: string;
  status?: string;
}

export const projects: Project[] = [
  {
    name: "Is This Normal?",
    description: "ask questions, vote and share thoughts (18+)",
    image: "/projects/is-this-normal.png",
    url: "https://is-this-normal-lac.vercel.app/",
    status: "live",
  },
  {
    name: "PassOnce",
    description: "exam practice platform for JAMB, WAEC, NECO, GCE and BECE",
    image: "",
    url: "",
  },
  {
    name: "NetSpeed Toolbox",
    description: "a collection of web tools",
    image: "",
    url: "",
  },
  {
    name: "Flow AI",
    description: "an AI chat application",
    image: "",
    url: "",
  },
];
