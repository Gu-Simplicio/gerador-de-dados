import type { CardData } from "../../interfaces/CardData";

function Card( props: CardData ){
    return (
        <div className="
                lg:w-45/100 md:w-50/100 w-80/100
                py-3 px-5
                flex flex-col
                border border-cor3
                rounded-2xl">
            
            { /* título do card */ }
            <h2 className="
                    text-2xl
                    font-bold"> {props.title} </h2>

            { /* texto principal */ }
            <p className="
                    w-95/100
                    my-2 px-2
                    indent-4">
                {props.text}
            </p>

            { /* botão do card */ }
            <a href={props.btnUrl} className="
                                        py-1 px-3
                                        self-end
                                        text-lg font-bold
                                        rounded-full
                                        text-white
                                        bg-cor4
                                        opacity-100
                                        shadow-[0px_2px_4px_#000]

                                        duration-150
                                        ease-in-out
                                        hover:opacity-90
                                        hover:shadow-cor4
                                        hover:shadow-[0px_1px_10px_#000]">
                { props.btnTxt }
            </a>
        </div>
    )
}

export default Card;