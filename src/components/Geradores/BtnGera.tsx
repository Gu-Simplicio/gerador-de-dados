function BtnGera( props: { funcao: Function } ) {

    return <button className="
                            py-1 px-3
                            text-xl font-bold text-cor1
                            rounded-full
                            cursor-pointer
                            bg-red-600

                            duration-150
                            ease-in-out
                            hover:opacity-90
                            hover:shadow-cor4
                            hover:shadow-[0px_5px_5px_#000]"
                            onClick={ () => props.funcao()}>
                Gerar
            </button>
}

export default BtnGera;