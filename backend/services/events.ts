import { NotFoundError } from "../util/errors.js" 
import { readData, writeData } from "./jsonUtils.js" 
import ConveneEvent from "../models/event.js"

export async function getAll(){ 
    const storedData = await readData('./events.json') 
    
    if (!storedData.events){ 
        throw new NotFoundError('Não foi possível encontrar qualquer evento.') 
    } 
    
    return storedData 
} 

export async function get(id: string){ 
    const storedData = await readData('./events.json') 
    
    if (!storedData){ 
        throw new NotFoundError('Não foi possível encontrar o evento.') 
    } 
    
    const event = storedData.events.find((ev: ConveneEvent) => ev.id === id) 
    
    if (!event){ 
        throw new NotFoundError('Não foi possível encontrar o evento.') 
    } 
    
    return event 
} 

export async function add(data: ConveneEvent){ 
    const storedData = await readData('./events.json') 
    
    storedData.events.unshift({ ...data, id: crypto.randomUUID() })
    await writeData(storedData, './events.json') 
} 

export async function replace(id: string, data: ConveneEvent){
    const storedData = await readData('./events.json') 
    
    if (!storedData.events || storedData.events.length === 0){
        throw new NotFoundError('Não foi possível encontrar o evento.') 
    } 
    
    const index = storedData.events.findIndex((ev: ConveneEvent) => ev.id === id) 
    
    if (index < 0){ 
        throw new NotFoundError('Não foi possível encontrar o evento.') 
    } 
    
    storedData.events[index] = { ...data, id } 
    
    await writeData(storedData, './events.json') 
} 

export async function remove(id: string){ 
    const storedData = await readData('./events.json')

    const updatedData = storedData.events.filter((ev: ConveneEvent) => ev.id !== id) 
    await writeData({ ...storedData, events: updatedData }, './events.json') 
} 