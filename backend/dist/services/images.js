import { NotFoundError } from "../util/errors.js";
import { readData } from "./jsonUtils.js";
export async function getAllImages() {
    const storedImages = await readData('./images.json');
    if (!storedImages) {
        throw new NotFoundError('Não foi possível encontrar qualquer imagem.');
    }
    return storedImages;
}
