import HeaderDropdown from "./HeaderDropdown";

function Header(props: { btnVoltar: boolean}) {
    return (
        <header className="
            relative
            py-1 px-3
            text-3xl font-bold text-center
            bg-cor1
            border-b border-cor2">

            <a href="/" className={props.btnVoltar ? "absolute left-5" : "hidden"}>
                Voltar
            </a>
            
            <a href="/"> 
                Gerador de dados    
            </a>
            
            <HeaderDropdown />
        </header>
    )
}

export default Header;