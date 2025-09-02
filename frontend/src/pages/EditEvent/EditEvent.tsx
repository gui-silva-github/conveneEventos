import { Link, redirect, useNavigate, useParams, useSubmit, useNavigation, useActionData } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"

import Modal from "../../components/UI/Modal/Modal"
import EventForm from "../../components/Events/Form/EventForm"
import { fetchEvent, updateEvent, queryClient } from "../../util/http"
import ErrorBlock from "../../components/UI/ErrorBlock/ErrorBlock"
import type { FC } from "react"
import type { LoaderFunctionArgs, ActionFunctionArgs } from "react-router-dom"
import ConveneEvent from "../../models/event"

const EditEvent: FC = () => {
    const navigate = useNavigate()
    const { state } = useNavigation()
    const submit = useSubmit()
    const params = useParams()
    const actionData = useActionData() as { error?: string, details?: any } | undefined

    const { data, isError, error } = useQuery({
        queryKey: ['events', params.id],
        queryFn: ({signal}) => {
            if (!params.id) throw new Error("Evento inválido")
            return fetchEvent({signal, id: params.id})
        },
        staleTime: 10000
    })

    function handleSubmit(formData: ConveneEvent){
        const fd = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                fd.append(key, value as string)
            }
        })
        submit(fd, { method: 'PUT' });
    }

    function handleClose(){
        navigate("../")
    }

    let content

    if (isError){
        content = <>
            <ErrorBlock 
                title="Falha ao carregar evento"
                message={(error as any).info?.message || "Falha ao carregar evento. Por favor, confira seus inputs e tente novamente mais tarde."}
            />
            <div className="form-actions">
                <Link to="../" className="button">
                    Ok
                </Link>
            </div>
        </>
    }

    if (data){
        content = (
            <>
            <EventForm inputData={data} onSubmit={handleSubmit}>
                {state === 'submitting' ? (
                    <p>Enviando dados...</p>
                ) : (
                    <>
                        <Link to="../" className="button-text">
                            Cancelar
                        </Link>
                        <button type="submit" className="button">
                            Atualizar
                        </button>
                    </>
                )}
            </EventForm>
            {actionData?.error && (
                <ErrorBlock
                    title="Erro ao atualizar evento"
                    message={actionData.error}
                    errors={actionData.details}
                />
            )}
            </>
        )
    }

    return (
        <Modal onClose={handleClose}>
            {content}
        </Modal>
    )
}

export default EditEvent

export function loader({params}: LoaderFunctionArgs){
    return queryClient.fetchQuery({
        queryKey: ['events', params.id],
        queryFn: ({signal}) => {
            if (!params.id) throw new Response("Evento não encontrado", {status: 404})
            return fetchEvent({signal, id: params.id})     
        }    
    })
}

export async function action({request, params}: ActionFunctionArgs){
    if (!params.id) {
        return { error: "Evento não encontrado" }
    }

    const formData = await request.formData()

    const updatedEventData: ConveneEvent = {
        id: params.id,
        title: (formData.get('title') as string) || '',
        description: (formData.get('description') as string) || '',
        date: formData.get('date') ? new Date(formData.get('date') as string) : new Date(),
        time: (formData.get('time') as string) || '',
        location: (formData.get('location') as string) || '',
        image: (formData.get('image') as string) || '',
    }

    try {
        const response = await updateEvent({ id: params.id, event: updatedEventData });
        if (!response.ok){
            const data = await response.json()
            return { error: data.message, details: data.errors }
        }

        await queryClient.invalidateQueries({ queryKey: ['events'] });
        return redirect('../');
    } catch (err: any) {
        throw new Response("Erro ao atualizar evento", { status: 500 });
    }
}