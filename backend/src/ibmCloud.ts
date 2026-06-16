import axios from "axios";
import type { ServerInventory } from "./types.js";


export async function getIamToken(
  apiKey: string
): Promise<string> {

  const response = await axios.post(
    "https://iam.cloud.ibm.com/identity/token",
    new URLSearchParams({
      grant_type:
        "urn:ibm:params:oauth:grant-type:apikey",
      apikey: apiKey,
    }),
    {
      headers: {
        "Content-Type":
          "application/x-www-form-urlencoded",
      },
    }
  );

  return response.data.access_token;
}

function getVpcEndpoint(
  region: string
) {
  return `https://${region}.iaas.cloud.ibm.com/v1`;
}

export function extractOsVersion(
  imageName?: string
): string {

  if (!imageName) {
    return "Unknown";
  }

  const match = imageName.match(
    /ibm-redhat-(\d+)-(\d+)/
  );

  if (!match) {
    return "Unknown";
  }

  return `rhel ${match[1]}.${match[2]}`;
}

function getPrivateIp(instance: any): string {

  return (
    instance.primary_network_interface
      ?.primary_ip?.address ??
    ""
  );
}

function getPublicIp(instance: any): string {

  const floatingIps =
    instance.network_interfaces?.flatMap(
      (nic: any) =>
        nic.floating_ips || []
    );

  return floatingIps?.[0]?.address ?? "";
}

async function fetchAllInstances(
  endpoint: string,
  token: string
) {
  let start: string | null = null;

  const instances: any[] = [];

  while (true) {

    let url =
      `${endpoint}/instances?version=2025-01-01&generation=2&limit=50`;

    if (start) {
      url += `&start=${encodeURIComponent(start)}`;
    }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const currentInstances =
      response.data.instances ?? [];

    instances.push(...currentInstances);

    console.log(
      `Fetched ${instances.length}/${response.data.total_count}`
    );

    const nextHref =
      response.data.next?.href;

    if (!nextHref) {
      break;
    }

    const nextUrl =
      new URL(nextHref);

    start =
      nextUrl.searchParams.get("start");

    console.log("NEXT START:", start);

    if (!start) {
      break;
    }
  }

  return instances;
}

export async function getInstances(
  token: string,
  client: string,
  region: string
): Promise<ServerInventory[]> {

  const endpoint =
    getVpcEndpoint(region);

  const rawInstances =
    await fetchAllInstances(
      endpoint,
      token
    );

  return rawInstances.map(
    (instance: any) => ({
      client,
      region,

      id: instance.id,
      name: instance.name,
      status: instance.status,

      zone: instance.zone?.name,

      vpc: instance.vpc?.name,

      profile: instance.profile?.name,

      image: instance.image?.name,

      osVersion:
        extractOsVersion(
          instance.image?.name
        ),

      privateIp:
        instance.primary_network_interface
          ?.primary_ip?.address,

      createdAt:
        instance.created_at,
    })
  );
}