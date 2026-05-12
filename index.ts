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



async function decodeHiddenMessage(googelDocurl: string): Promise<void> {
    const res = await fetch(googelDocurl);
    const page = await res.text();

    const row = [...page.matchAll(/<tr[\s\S]*?<\/tr>/g)];
    const store: { x: number; y: number; value: string }[] = []
    let biggestX = 0
    let biggestY = 0;

    for (let i = 1; i < row.length; i++) {
        const currentRow = row[i][0];

        const cell = [...currentRow.matchAll(/<td[\s\S]*?>([\s\S]*?)<\/td>/g)];

        if (cell.length < 3) continue;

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

    const gridstructure: string[][] = [];
    for (let y = 0; y <= biggestY; y++) {
        const rows: string[] = [];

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

decodeHiddenMessage("https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub")