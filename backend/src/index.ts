import dotenv from "dotenv";

dotenv.config();

import { CLIENTS } from "./config.js";
import {
  createInventoryExcel
} from "./excel.js";
import {
  getIamToken,
  getInstances,
} from "./ibmCloud.js";

import { REGIONS } from "./types.js";

import {
  getPowerVsServers,
} from "./powerVs.js";

async function main() {

  const allServers = [];
  const vpcServersArray = [];
  const powerServersArray = [];

  // ==========================
  // VPC SERVERS
  // ==========================

  console.log(
    "\n========== VPC COLLECTION ==========\n"
  );

  for (const client of CLIENTS) {

    const token =
      await getIamToken(
        client.apiKey
      );

    for (const region of REGIONS) {

      try {

        const servers =
          await getInstances(
            token,
            client.name,
            region.code
          );

        vpcServersArray.push(
          ...servers.map(
            (server) => ({
              serverType: "VPC",
              ...server,
            })
          )
        );

        console.log(
          `${client.name} | ${region.code} | ${servers.length}`
        );

      } catch (err) {

        console.log(
          `${client.name} | ${region.code} | No resources`
        );
      }
    }
  }

  // ==========================
  // POWERVS SERVERS
  // ==========================

  console.log(
    "\n========== POWERVS COLLECTION ==========\n"
  );

  for (const client of CLIENTS) {

    try {

      const powerServers =
        await getPowerVsServers(
          client.name,
          client.apiKey
        );

      powerServersArray.push(
        ...powerServers.map(
          (server) => ({
            serverType: "POWERVS",
            ...server,
          })
        )
      );

      console.log(
        `${client.name} | PowerVS | ${powerServers.length}`
      );

    } catch (err) {

      console.error(
        `${client.name} | PowerVS failed`,
        err
      );
    }
  }

  // console.table(
  //   ...powerServersArray, ...vpcServersArray
  // );

  console.log(
    `VPC Total: ${vpcServersArray.length}`
  );

  console.log(
    `PowerVS Total: ${powerServersArray.length}`
  );

  await createInventoryExcel(
    vpcServersArray,
    powerServersArray
  );

  const files =
    await createInventoryExcel(
        vpcServersArray,
        powerServersArray
    );

    console.log(files);
  // await testBoxToken();

  console.log(
    `\nTOTAL INVENTORY: ${vpcServersArray.length + powerServersArray.length}`
  );
}

main().catch(console.error);