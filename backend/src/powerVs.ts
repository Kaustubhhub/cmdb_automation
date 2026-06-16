import { execSync } from "node:child_process";
import type { PowerVsServer } from "./types.js";

function runCommand(command: string): string {
    return execSync(command, {
        encoding: "utf8",
        maxBuffer: 1024 * 1024 * 50,
    });
}

function login(apiKey: string) {
    runCommand(
        `ibmcloud login --apikey ${apiKey} -q`
    );
}

function getWorkspaces() {
    const result = runCommand(
        "ibmcloud pi workspace ls --json"
    );

    const json = JSON.parse(result);

    return json.Payload.workspaces;
}

function targetWorkspace(crn: string) {
    runCommand(
        `ibmcloud pi workspace target "${crn}"`
    );
}

function getInstances() {
    const result = runCommand(
        "ibmcloud pi instance ls --json"
    );

    return JSON.parse(result).pvmInstances;
}

export async function getPowerVsServers(
    client: string,
    apiKey: string
): Promise<PowerVsServer[]> {

    console.log(`\n${client} login...`);

    login(apiKey);

    const workspaces = getWorkspaces();

    const servers: PowerVsServer[] = [];

    for (const workspace of workspaces) {

        const crn =
            workspace.details.crn;

        const workspaceName =
            workspace.name;

        const region =
            workspace.location.region;

        console.log(
            `${client} | ${workspaceName}`
        );

        targetWorkspace(crn);

        const instances =
            getInstances();

        for (const instance of instances) {

            const ips =
                instance.networkPorts
                    ?.map(
                        (x: any) =>
                            x.privateIP
                    )
                    .filter(Boolean)
                    .join(",");

            servers.push({
                client,

                workspace:
                    workspaceName,

                region,

                id: instance.id,

                name: instance.name,

                status:
                    instance.status,

                // osType:
                //     instance.operatingSystem
                //         ?.type ?? "",

                osVersion:
                    instance.operatingSystem
                        ?.version ?? "",

                // cpu:
                //     instance.virtualCores
                //         ?.assigned ??
                //     instance.cores
                //         ?.assigned ??
                //     0,

                // memoryGb:
                //     instance.memory
                //         ?.assigned ?? 0,

                privateIp: ips,

                createdAt:
                    instance.creationDate,
            });
        }

        console.log(
            `${client} | ${workspaceName} | ${instances.length}`
        );
    }

    return servers;
}