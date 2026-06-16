import ExcelJS from "exceljs";
import path from "node:path";
import os from "node:os";

export async function createInventoryExcel(
    vpcServers: any[],
    powerVsServers: any[]
) {
    const workbook =
        new ExcelJS.Workbook();

    /*
     * ==========================================
     * VPC SHEET
     * ==========================================
     */

    const vpcSheet =
        workbook.addWorksheet(
            "VPC Servers"
        );

    vpcSheet.columns = [
        {
            header: "Client",
            key: "client",
            width: 15,
        },
        {
            header: "Region",
            key: "region",
            width: 15,
        },
        {
            header: "VPC",
            key: "vpc",
            width: 30,
        },
        {
            header: "Server Name",
            key: "name",
            width: 40,
        },
        {
            header: "Server ID",
            key: "id",
            width: 45,
        },
        {
            header: "Status",
            key: "status",
            width: 15,
        },
        {
            header: "Zone",
            key: "zone",
            width: 20,
        },
        {
            header: "Profile",
            key: "profile",
            width: 25,
        },
        {
            header: "OS Version",
            key: "osVersion",
            width: 40,
        },
        {
            header: "Private IP",
            key: "privateIp",
            width: 25,
        },
        {
            header: "Public IP",
            key: "publicIp",
            width: 25,
        },
        {
            header: "Created At",
            key: "createdAt",
            width: 25,
        },
    ];

    vpcSheet.getRow(1).font = {
        bold: true,
    };

    vpcServers.forEach(server => {
        vpcSheet.addRow(server);
    });

    vpcSheet.autoFilter = {
        from: "A1",
        to: "L1",
    };

    /*
     * ==========================================
     * POWERVS SHEET
     * ==========================================
     */

    const powerSheet =
        workbook.addWorksheet(
            "PowerVS Servers"
        );

    powerSheet.columns = [
        {
            header: "Client",
            key: "client",
            width: 15,
        },
        {
            header: "Workspace",
            key: "workspace",
            width: 35,
        },
        {
            header: "Region",
            key: "region",
            width: 20,
        },
        {
            header: "Server Name",
            key: "name",
            width: 40,
        },
        {
            header: "Server ID",
            key: "id",
            width: 45,
        },
        {
            header: "Status",
            key: "status",
            width: 15,
        },
        {
            header: "OS Version",
            key: "osVersion",
            width: 60,
        },
        {
            header: "Private IP(s)",
            key: "privateIp",
            width: 40,
        },
        {
            header: "Created At",
            key: "createdAt",
            width: 25,
        },
    ];

    powerSheet.getRow(1).font = {
        bold: true,
    };

    powerVsServers.forEach(server => {
        powerSheet.addRow(server);
    });

    powerSheet.autoFilter = {
        from: "A1",
        to: "I1",
    };

    /*
     * ==========================================
     * SUMMARY SHEET
     * ==========================================
     */

    const summarySheet =
        workbook.addWorksheet(
            "Summary"
        );

    summarySheet.columns = [
        {
            header: "Metric",
            key: "metric",
            width: 30,
        },
        {
            header: "Count",
            key: "count",
            width: 30,
        },
    ];

    summarySheet.addRows([
        {
            metric: "Total VPC Servers",
            count: vpcServers.length,
        },
        {
            metric: "Total PowerVS Servers",
            count: powerVsServers.length,
        },
        {
            metric: "Grand Total",
            count:
                vpcServers.length +
                powerVsServers.length,
        },
        {
            metric: "Generated At",
            count:
                new Date().toISOString(),
        },
    ]);

    summarySheet.getRow(1).font = {
        bold: true,
    };

    /*
     * ==========================================
     * ONEDRIVE SAVE
     * ==========================================
     */

    const oneDriveRoot =
    "/mnt/c/Users/KaustubhKumbhare/OneDrive - IBM/CMDB";

    const latestFile =
        path.join(
            oneDriveRoot,
            "Latest",
            "inventory.xlsx"
        );

    const archiveFile =
        path.join(
            oneDriveRoot,
            "Archive",
            `inventory_${
                new Date()
                    .toISOString()
                    .split("T")[0]
            }.xlsx`
        );

    /*
     * Latest copy
     */

    await workbook.xlsx.writeFile(
        latestFile
    );

    /*
     * Archive copy
     */

    await workbook.xlsx.writeFile(
        archiveFile
    );

    console.log(
        `Latest: ${latestFile}`
    );

    console.log(
        `Archive: ${archiveFile}`
    );

    return {
        latestFile,
        archiveFile,
    };
}