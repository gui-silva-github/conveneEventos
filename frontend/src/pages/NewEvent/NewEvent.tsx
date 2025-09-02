import { Link, useNavigate } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"

import Modal from "../../components/UI/Modal/Modal"
import EventForm from "../../components/Events/Form/EventForm"

import { createNewEvent } from "../../util/http"
import ErrorBlock from "../../components/UI/ErrorBlock/ErrorBlock"
import { queryClient } from "../../util/http"
import type { FC } from "react"
import ConveneEvent from "../../models/event"

const NewEvent: FC = () => {
    const navigate = useNavigate()

    const { mutate, isPending, isError, error } = useMutation({
        mutationFn: createNewEvent,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['events'] })
            navigate('/events')
        }
    })

    function handleSubmit(formData: ConveneEvent){
        mutate(formData)
    }

    return (
        <Modal onClose={() => navigate("../")}>
            <EventForm onSubmit={handleSubmit}>
                {isPending && 'Enviando...'}
                {!isPending && (
                    <>
                        <Link to="../" className="button-text">
                            Cancelar
                        </Link>
                        <button type="submit" className="button">
                            Criar
                        </button>
                    </>
                )}
            </EventForm>
            {isError && (
                <ErrorBlock 
                    title="Falha ao criar evento"
                    message={(error as any).info?.message || "Erros de validação:"}
                    errors={(error as any).info?.errors || []}
                />
            )}
        </Modal>
    )
}

export default NewEvent