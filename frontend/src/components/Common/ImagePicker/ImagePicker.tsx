import type { FC } from "react"
import classes from "./ImagePicker.module.css"

type Image = {
    path: string
    caption: string
}

const ImagePicker: FC<{images: Image[], selectedImage: string, onSelect: (imagePath: string) => void}> = ({images, selectedImage, onSelect}) => {
    return (
        <div id="image-picker">
            <p className={classes.p}>Selecione uma imagem</p>
            <ul className={classes.ul}>
                {images.map((image) => (
                    <li
                        key={image.path}
                        onClick={() => onSelect(image.path)}
                        className={selectedImage === image.path ? `${classes.li} ${classes.selected}` : `${classes.li}`}
                    >
                        <img 
                            className={classes.img}
                            src={`http://localhost:3000/${image.path}`}
                            alt={image.caption}
                        />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default ImagePicker