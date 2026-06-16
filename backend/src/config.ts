import * as dotenv from "dotenv"

dotenv.config()

export const CLIENTS = [
  {
    name: "C1O",
    apiKey: process.env.C1O_API_KEY!,
  },
  {
    name: "HBL",
    apiKey: process.env.HBL_API_KEY!,
  },
  {
    name: "LAZ",
    apiKey: process.env.LAZ_API_KEY!,
  },
  {
    name: "MSP",
    apiKey: process.env.MSP_API_KEY!,
  },
  {
    name: "MSP_NP",
    apiKey: process.env.MSP_NP_API_KEY!,
  },
  {
    name: "CPE",
    apiKey: process.env.CPE_API_KEY!,
  },
  {
    name: "CXT",
    apiKey: process.env.CXT_API_KEY!,
  },
];