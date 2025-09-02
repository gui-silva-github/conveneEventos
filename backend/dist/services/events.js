import { NotFoundError } from "../util/errors.js";
import { readData, writeData } from "./jsonUtils.js";
export async function getAll() {
    const storedData = await readData('./events.json');
    if (!storedData.events) {
        throw new NotFoundError('Não foi possível encontrar qualquer evento.');
    }
    return storedData;
}
export async function get(id) {
    const storedData = await readData('./events.json');
    if (!storedData) {
        throw new NotFoundError('Não foi possível encontrar o evento.');
    }
    const event = storedData.events.find((ev) => ev.id === id);
    if (!event) {
        throw new NotFoundError('Não foi possível encontrar o evento.');
    }
    return event;
}
export async function add(data) {
    const storedData = await readData('./events.json');
    storedData.events.unshift({ ...data, id: crypto.randomUUID() });
    await writeData(storedData, './events.json');
}
export async function replace(id, data) {
    const storedData = await readData('./events.json');
    if (!storedData.events || storedData.events.length === 0) {
        throw new NotFoundError('Não foi possível encontrar o evento.');
    }
    const index = storedData.events.findIndex((ev) => ev.id === id);
    if (index < 0) {
        throw new NotFoundError('Não foi possível encontrar o evento.');
    }
    storedData.events[index] = { ...data, id };
    await writeData(storedData, './events.json');
}
export async function remove(id) {
    const storedData = await readData('./events.json');
    const updatedData = storedData.events.filter((ev) => ev.id !== id);
    await writeData({ ...storedData, events: updatedData }, './events.json');
}
