import fs from "fs"

import { EventsData } from "../models/storage.js"

export async function readData(url: string): Promise<EventsData>{
    const data = await fs.promises.readFile(url, 'utf8')
    return data ? JSON.parse(data) : { events: [] }
}

export async function writeData(data: EventsData, url: string): Promise<void>{
    await fs.promises.writeFile(url, JSON.stringify(data))
}