import DropdownButton from "./DropdownButton";

function HeaderDropdown() {
    return (

        <div className="
                group absolute top-1 right-5">
            Modos de cor

            <div className="
                    absolute top-full right-0
                    border border-1
                    rounded-lg shadow-lg
                    py-1 px-2
                    flex flex-col gap-2
                    
                    scale-y-0 group-hover:scale-y-100 origin-top duration-200">
                <DropdownButton theme="light"/>
                <DropdownButton theme="dark"/>
            </div>
        </div>
    )
}

export default HeaderDropdown;