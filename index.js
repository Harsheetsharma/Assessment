"use strict";
// import pLimit from "p-limit";
// type Job = { id: string; payload: any }
// type Result = { id: string; status: 'success' | 'failed'; attempts: number; error?: string }
// async function sleeep(sleep: number) {
//     return new Promise(resolve => setTimeout(resolve, sleep));
// }
// async function executeJobs(job: Job): Promise<void> {
//     await new Promise(resolve => setTimeout(resolve, 1000));
//     if (Math.random() < 0.3) throw new Error("Failed!");
// }
// async function processallJobs(jobs: Job,): Promise<Result> {
//     let attempts = 0;
//     let maxretries = 2;
//     while (attempts <= maxretries) {
//         attempts++;
//         try {
//             await executeJobs(jobs);
//             return { id: jobs.id, status: 'success', attempts }
//         } catch (err: any) {
//             if (attempts >= maxretries) {
//                 return {
//                     id: jobs.id,
//                     status: 'failed',
//                     attempts: attempts,
//                     error: err instanceof Error ? err.message : String(err)
//                 };
//             }
//             const backoff = 1000 * Math.pow(2, attempts - 1);
//             await sleeep(backoff);
//         }
//     }
//     return { id: jobs.id, status: "failed", attempts, error: "Max retries reached!" };
// }
// async function ProcessJobs(jobs: Job[]): Promise<Result[]> {
//     const limit = pLimit(3);
//     const result = await Promise.all(
//         jobs.map(job => limit(() => processallJobs(job))),
//     );
//     return result;
// }
// async function decodeSecretMessage(url: string): Promise<void> {
//     // get the content
//     const result = await fetch(url);
//     const html = await result.text();
//     // extract row from content
//     const matchrow = [...html.matchAll(/<tr[\s\S]*?<\/tr>/g)];
//     const points: { x: number; y: number; char: string }[] = [];
//     let maxX = 0;
//     let maxY = 0;
//     // skip first one
//     for (let i = 1; i < matchrow.length; i++) {
//         const row = matchrow[i][0];
//         // get cells
//         const cellMatches = [...row.matchAll(/<td[\s\S]*?>([\s\S]*?)<\/td>/g)];
//         if (cellMatches.length < 3) {
//             continue;
//         }
//         // clean output
//         const xText = cellMatches[0][1].replace(/<[^>]*>/g, "").trim();
//         const charText = cellMatches[1][1].replace(/<[^>]*>/g, "").trim();
//         const yText = cellMatches[2][1].replace(/<[^>]*>/g, "").trim();
//         const x = Number(xText);
//         const y = Number(yText);
//         const char = charText;
//         points.push({ x, y, char });
//         maxX = Math.max(maxX, x);
//         maxY = Math.max(maxY, y);
//     }
//     // create table like structure
//     const grid: string[][] = Array.from(
//         { length: maxY + 1 },
//         () => Array(maxX + 1).fill(" ")
//     );
//     // place chars into grids
//     for (const point of points) {
//         grid[point.y][point.x] = point.char;
//     }
//     // show the coded message
//     for (const row of grid) {
//         console.log(row.join(""));
//     }
// }
// async function decodeSecretMessage(docUrl: string): Promise<void> {
//     // get the page content
//     const res = await fetch(docUrl);
//     const page = await res.text();
//     // find all table rows
//     const rows = [...page.matchAll(/<tr[\s\S]*?<\/tr>/g)];
//     // store all characters with their positions
//     const stuff: { x: number; y: number; value: string }[] = [];
//     let biggestX = 0;
//     let biggestY = 0;
//     // skip first row because it's just headers
//     for (let i = 1; i < rows.length; i++) {
//         const currentRow = rows[i][0];
//         // grab all cells from current row
//         const cells = [...currentRow.matchAll(/<td[\s\S]*?>([\s\S]*?)<\/td>/g)];
//         // ignore broken rows
//         if (cells.length < 3) {
//             continue;
//         }
//         // clean extra html tags/spaces
//         const xRaw = cells[0][1].replace(/<[^>]+>/g, "").trim();
//         const charRaw = cells[1][1].replace(/<[^>]+>/g, "").trim();
//         const yRaw = cells[2][1].replace(/<[^>]+>/g, "").trim();
//         const x = Number(xRaw);
//         const y = Number(yRaw);
//         stuff.push({
//             x: x,
//             y: y,
//             value: charRaw
//         });
//         // keep track of grid size
//         if (x > biggestX) {
//             biggestX = x;
//         }
//         if (y > biggestY) {
//             biggestY = y;
//         }
//     }
//     // make empty grid filled with spaces
//     const grid: string[][] = [];
//     for (let y = 0; y <= biggestY; y++) {
//         const row: string[] = [];
//         for (let x = 0; x <= biggestX; x++) {
//             row.push(" ");
//         }
//         grid.push(row);
//     }
//     // place characters into correct spots
//     for (const item of stuff) {
//         grid[item.y][item.x] = item.value;
//     }
//     // print final message
//     for (const row of grid) {
//         console.log(row.join(""));
//     }
// }
// decodeSecretMessage("https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub");
async function decodeHiddenMessage(googelDocurl) {
    const res = await fetch(googelDocurl);
    const page = await res.text();
    const row = [...page.matchAll(/<tr[\s\S]*?<\/tr>/g)];
    const store = [];
    let biggestX = 0;
    let biggestY = 0;
    for (let i = 1; i < row.length; i++) {
        const currentRow = row[i][0];
        const cell = [...currentRow.matchAll(/<td[\s\S]*?>([\s\S]*?)<\/td>/g)];
        if (cell.length < 3)
            continue;
        const xRow = cell[0][1].replace(/<[^>]+>/g, "").trim();
        const charRow = cell[1][1].replace(/<[^>]+>/g, "").trim();
        const yRow = cell[2][1].replace(/<[^>]+>/g, "").trim();
        const x = Number(xRow);
        const y = Number(yRow);
        store.push({
            x: x,
            y: y,
            value: charRow
        });
        if (x > biggestX) {
            biggestX = x;
        }
        if (y > biggestY) {
            biggestY = y;
        }
    }
    const gridstructure = [];
    for (let y = 0; y <= biggestY; y++) {
        const rows = [];
        for (let x = 0; x <= biggestX; x++) {
            rows.push(" ");
        }
        gridstructure.push(rows);
    }
    for (const item of store) {
        gridstructure[item.y][item.x] = item.value;
    }
    for (const row of gridstructure) {
        console.log(row.join(""));
    }
}
decodeHiddenMessage("https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub");
